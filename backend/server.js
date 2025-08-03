const express = require('express');
const cors = require('cors');
const multer = require('multer');
const { createClient } = require('@supabase/supabase-js');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Initialize Supabase client
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY // Using service key for backend operations
);

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Configure multer for file uploads
const storage = multer.memoryStorage();
const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF files are allowed!'), false);
    }
  }
});

// Test endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Request Manager API is running!',
    timestamp: new Date().toISOString()
  });
});

// Get all requests
app.get('/api/requests', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('requests')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    
    res.json({
      success: true,
      data: data || [],
      count: data?.length || 0
    });
  } catch (error) {
    console.error('Error fetching requests:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch requests',
      error: error.message
    });
  }
});

// Get single request
app.get('/api/requests/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const { data, error } = await supabase
      .from('requests')
      .select('*')
      .eq('id', id)
      .single();
    
    if (error) throw error;
    
    if (!data) {
      return res.status(404).json({
        success: false,
        message: 'Request not found'
      });
    }
    
    res.json({
      success: true,
      data: data
    });
  } catch (error) {
    console.error('Error fetching request:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch request',
      error: error.message
    });
  }
});

// Create new request
app.post('/api/requests', upload.single('pdf'), async (req, res) => {
  try {
    const { name, phone } = req.body;
    const pdfFile = req.file;
    
    // Validate required fields
    if (!name || !phone) {
      return res.status(400).json({
        success: false,
        message: 'Name and phone are required'
      });
    }
    
    if (!pdfFile) {
      return res.status(400).json({
        success: false,
        message: 'PDF file is required'
      });
    }
    
    let fileUrl = null;
    
    // Upload file to Supabase Storage
    try {
      const fileName = `${Date.now()}_${pdfFile.originalname}`;
      const { data: fileData, error: fileError } = await supabase.storage
        .from('pdf-files')
        .upload(fileName, pdfFile.buffer, {
          contentType: 'application/pdf',
          upsert: false
        });
      
      if (fileError) {
        console.warn('File upload failed:', fileError.message);
      } else {
        // Get public URL
        const { data: urlData } = supabase.storage
          .from('pdf-files')
          .getPublicUrl(fileName);
        fileUrl = urlData.publicUrl;
      }
    } catch (fileUploadError) {
      console.warn('File upload error:', fileUploadError);
      // Continue without file URL - we'll store just the filename
    }
    
    // Insert request into database
    const { data, error } = await supabase
      .from('requests')
      .insert([
        {
          name: name.trim(),
          phone: phone.trim(),
          filename: pdfFile.originalname,
          file_url: fileUrl
        }
      ])
      .select();
    
    if (error) throw error;
    
    res.status(201).json({
      success: true,
      message: 'Request created successfully',
      data: data[0]
    });
    
  } catch (error) {
    console.error('Error creating request:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create request',
      error: error.message
    });
  }
});

// Update request
app.put('/api/requests/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, phone } = req.body;
    
    const { data, error } = await supabase
      .from('requests')
      .update({ 
        name: name?.trim(), 
        phone: phone?.trim(),
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select();
    
    if (error) throw error;
    
    if (!data || data.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Request not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Request updated successfully',
      data: data[0]
    });
    
  } catch (error) {
    console.error('Error updating request:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update request',
      error: error.message
    });
  }
});

// Delete request
app.delete('/api/requests/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    // First get the request to check if file needs to be deleted
    const { data: requestData } = await supabase
      .from('requests')
      .select('file_url')
      .eq('id', id)
      .single();
    
    // Delete the request from database
    const { error } = await supabase
      .from('requests')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
    
    // Optionally delete file from storage
    if (requestData?.file_url) {
      try {
        const fileName = requestData.file_url.split('/').pop();
        await supabase.storage
          .from('pdf-files')
          .remove([fileName]);
      } catch (fileDeleteError) {
        console.warn('File deletion failed:', fileDeleteError);
      }
    }
    
    res.json({
      success: true,
      message: 'Request deleted successfully'
    });
    
  } catch (error) {
    console.error('Error deleting request:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete request',
      error: error.message
    });
  }
});

// Error handling middleware
app.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        success: false,
        message: 'File too large. Maximum size is 10MB.'
      });
    }
  }
  
  console.error('Unhandled error:', error);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint not found'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
});

module.exports = app;