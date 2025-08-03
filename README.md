# 🚀 Request Management System

A modern, full-stack web application for managing requests with PDF file uploads. Built with Node.js, Express, Supabase, and Tailwind CSS.

## ✨ Features

- **Modern UI/UX** with Tailwind CSS and Alpine.js
- **Secure Backend** with API endpoints
- **File Upload** support for PDF documents
- **Real-time** request management
- **Responsive Design** works on all devices
- **Database Storage** with Supabase
- **RESTful API** architecture

## 🛠️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Supabase** - Database and file storage
- **Multer** - File upload handling

### Frontend
- **HTML5** - Structure
- **Tailwind CSS** - Styling
- **Alpine.js** - Reactivity
- **Font Awesome** - Icons

## 📋 Prerequisites

1. **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
2. **Supabase Account** - [Sign up here](https://supabase.com/)
3. **Code Editor** - VS Code recommended

## 🚀 Quick Setup

### Step 1: Clone/Download Project
```bash
# Create project folder
mkdir request-manager
cd request-manager

# Create folder structure
mkdir backend frontend
```

### Step 2: Backend Setup
```bash
# Navigate to backend folder
cd backend

# Initialize npm and install dependencies
npm init -y
npm install express cors multer @supabase/supabase-js dotenv
npm install -D nodemon

# Create the files (copy from artifacts above)
# - server.js
# - package.json
# - .env
```

### Step 3: Frontend Setup
```bash
# Navigate to frontend folder
cd ../frontend

# Initialize npm and install dependencies
npm init -y
npm install express

# Create the files (copy from artifacts above)
# - index.html
# - server.js
# - package.json
```

### Step 4: Supabase Configuration

1. **Create Supabase Project:**
   - Go to [supabase.com](https://supabase.com)
   - Create new project: `request-manager`
   - Wait for setup completion

2. **Create Database Table:**
   - Go to Table Editor
   - Create new table: `requests`
   - Turn OFF Row Level Security
   - Add columns:
     ```sql
     id (int8, primary key, identity)
     created_at (timestamptz, default: now())
     name (text)
     phone (text)
     filename (text)
     file_url (text)
     ```

3. **Create Storage Bucket (Optional):**
   - Go to Storage
   - Create bucket: `pdf-files`
   - Make it public
   - Set up policies for public access

4. **Get API Keys:**
   - Go to Settings → API
   - Copy Project URL and API keys

### Step 5: Environment Configuration

Edit `backend/.env`:
```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_KEY=your-service-key-here
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

## 🎯 Running the Application

### Start Backend (Terminal 1):
```bash
cd backend
npm run dev
```
Server will start on: http://localhost:5000

### Start Frontend (Terminal 2):
```bash
cd frontend
npm start
```
Frontend will start on: http://localhost:3000

### Open Application:
Visit: http://localhost:3000

## 📱 Usage Guide

1. **Create Request:**
   - Fill in name and phone number
   - Upload a PDF file
   - Click "Create Request"

2. **View Requests:**
   - All requests appear in the right panel
   - Click any request to view details

3. **Delete Request:**
   - Hover over a request item
   - Click the red delete button
   - Confirm deletion

## 🔧 API Endpoints

### Health Check
```
GET /api/health
```

### Requests
```
GET    /api/requests       # Get all requests
GET    /api/requests/:id   # Get single request
POST   /api/requests       # Create new request
PUT    /api/requests/:id   # Update request
DELETE /api/requests/:id   # Delete request
```

## 📂 Project Structure
```
request-manager/
├── backend/
│   ├── server.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── index.html
│   ├── server.js
│   └── package.json
└── README.md
```

## 🎨 Design Features

- **Glass Morphism** effects
- **Gradient Backgrounds**
- **Smooth Animations**
- **Drag & Drop** file upload
- **Responsive Layout**
- **Modern Icons**
- **Interactive Feedback**

## 🔒 Security Features

- **Backend API** separation
- **Environment Variables** for secrets
- **File Type Validation**
- **File Size Limits**
- **Error Handling**

## 🌐 Deployment Options

### Option 1: Vercel (Recommended)
- Deploy frontend to Vercel
- Deploy backend to Vercel Functions

### Option 2: Netlify + Heroku
- Frontend on Netlify
- Backend on Heroku

### Option 3: Digital Ocean
- Full-stack deployment on droplets

## 🐛 Troubleshooting

### Common Issues:

1. **"Cannot connect to backend"**
   - Make sure backend server is running on port 5000
   - Check if .env file has correct Supabase credentials

2. **"Database connection failed"**
   - Verify Supabase URL and keys in .env
   - Ensure requests table exists
   - Check if RLS is disabled

3. **"File upload failed"**
   - Create pdf-files bucket in Supabase Storage
   - Set proper storage policies

4. **"CORS errors"**
   - Ensure FRONTEND_URL in .env matches your frontend URL

## 📈 Future Enhancements

- [ ] User authentication
- [ ] Email notifications
- [ ] Request status tracking
- [ ] Advanced search/filters
- [ ] Export to Excel/CSV
- [ ] Mobile app version
- [ ] Real-time updates with WebSockets

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

This project is open source and available under the MIT License.

---

**Happy Coding!** 🎉

For support, please check the troubleshooting section above or create an issue.