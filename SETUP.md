# ATS Resume Analyzer - Setup Guide

## Overview
Full Stack ATS Resume Analyzer with AI-powered insights, built with React frontend and Node.js backend.

## Prerequisites
- Node.js 16+ and npm
- MongoDB (local or Atlas)
- Cloudinary account (for file storage)
- Google Gemini API key (for AI features)

## Quick Start

### 1. Backend Setup

#### Install Dependencies
```bash
cd backend
npm install
```

#### Configure Environment
Create a `backend/.env` file:
```env
NODE_ENV=development
PORT=5000

MONGODB_URI=mongodb://localhost:27017/ats-analyzer

JWT_SECRET=your_super_secret_jwt_key_change_this
JWT_EXPIRE=7d

CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret

GEMINI_API_KEY=your_gemini_api_key

FRONTEND_URL=http://localhost:3000
```

#### Start Backend Server
```bash
npm start
```

Server will run on http://localhost:5000

### 2. Frontend Setup

#### Install Dependencies
```bash
cd ..
npm install
```

#### Configure Environment
Create a `.env` file in the root:
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

#### Start Frontend
```bash
npm run dev
```

Frontend will run on http://localhost:3000

## Getting API Keys

### MongoDB
1. Local: Install MongoDB Community Edition
2. Cloud: Create free cluster at https://www.mongodb.com/cloud/atlas
3. Get connection string and add to `MONGODB_URI`

### Cloudinary
1. Sign up at https://cloudinary.com
2. Go to Dashboard
3. Copy Cloud Name, API Key, and API Secret
4. Add to environment variables

### Google Gemini API
1. Visit https://makersuite.google.com/app/apikey
2. Create API key
3. Add to `GEMINI_API_KEY`

## Testing the Backend

### Method 1: Using the Test Script
```bash
cd backend
node test-routes.js
```

### Method 2: Manual Testing
1. Start backend server
2. Visit http://localhost:5000 - should see API info
3. Visit http://localhost:5000/api-docs - Swagger documentation

### Method 3: Using Frontend
1. Start both backend and frontend
2. Visit http://localhost:3000
3. Click "Register New User"
4. Create account and test features

## Common Issues

### Issue 1: Registration Not Working

**Symptoms:**
- Registration form doesn't submit
- No error message or network error

**Solutions:**
1. Check if backend is running: `curl http://localhost:5000`
2. Check MongoDB connection in backend console
3. Verify `.env` files exist in both root and backend folders
4. Check browser console for CORS errors
5. Ensure MONGODB_URI is correct

### Issue 2: Cannot Connect to Database

**Solutions:**
1. If using local MongoDB:
   - Install MongoDB: `brew install mongodb-community` (Mac) or download from mongodb.com
   - Start MongoDB: `brew services start mongodb-community` (Mac)
   - Verify: `mongosh` (should connect)

2. If using MongoDB Atlas:
   - Whitelist your IP address in Atlas dashboard
   - Use correct connection string format
   - Replace `<password>` with your actual password

### Issue 3: File Upload Fails

**Solutions:**
1. Verify Cloudinary credentials in backend/.env
2. Check `uploads/` folder exists in backend directory
3. Ensure file is PDF or DOCX format
4. Check file size is under 5MB

### Issue 4: AI Features Not Working

**Solutions:**
1. Verify GEMINI_API_KEY in backend/.env
2. Check API quota at Google AI Studio
3. Ensure you're using a valid Gemini model

## Project Structure

```
project/
├── backend/
│   ├── src/
│   │   ├── config/       # Database, Cloudinary, Swagger
│   │   ├── controllers/  # Request handlers
│   │   ├── models/       # MongoDB schemas
│   │   ├── routes/       # API endpoints
│   │   ├── services/     # Business logic
│   │   ├── middlewares/  # Auth, validation, errors
│   │   └── utils/        # Helper functions
│   ├── uploads/          # Temporary file storage
│   ├── .env             # Backend environment variables
│   └── server.js        # Entry point
├── src/
│   ├── components/      # Reusable UI components
│   ├── context/         # React context (Auth)
│   ├── pages/           # Page components
│   ├── services/        # API client
│   └── styles/          # CSS files
├── .env                 # Frontend environment variables
└── package.json         # Frontend dependencies
```

## API Endpoints

### Authentication
- POST /api/auth/register - Register new user
- POST /api/auth/login - Login user
- GET /api/auth/profile - Get user profile (protected)

### Resume
- POST /api/resume/upload - Upload resume (protected)
- GET /api/resume - Get all resumes (protected)
- GET /api/resume/:id - Get specific resume (protected)
- POST /api/resume/analyze - Analyze with job description (protected)
- POST /api/resume/compare - Compare two resumes (protected)

### AI Features
- POST /api/ai/rewrite - Rewrite resume for role (protected)
- POST /api/ai/recruiter-feedback - Get recruiter feedback (protected)
- POST /api/ai/skills-gap - Analyze skills gap (protected)
- POST /api/ai/interview-probability - Calculate probability (protected)
- POST /api/ai/chat-coach - AI career coach chat (protected)

## Features

### Frontend
- Public landing page
- User authentication (register/login)
- Resume upload with drag-and-drop
- ATS score visualization with charts
- Job description matching
- Resume comparison
- AI career coach chat
- Responsive design

### Backend
- RESTful API with MVC architecture
- JWT authentication
- File upload (PDF/DOCX)
- ATS scoring algorithm
- Google Gemini AI integration
- MongoDB database
- Input validation
- Error handling
- API documentation (Swagger)

## Security Features
- Password hashing with bcrypt
- JWT token authentication
- Rate limiting
- MongoDB sanitization
- Helmet security headers
- CORS protection
- Input validation with Joi

## Development
```bash
npm run dev         # Start Vite dev server
npm run build       # Build for production
npm run lint        # Run ESLint
npm run preview     # Preview production build
```

## Deployment

### Frontend (Vercel)
1. Push code to GitHub
2. Import repository in Vercel
3. Add environment variable: `VITE_API_BASE_URL`
4. Deploy

### Backend (Render/Railway/Heroku)
1. Push code to GitHub
2. Create new web service
3. Set build command: `cd backend && npm install`
4. Set start command: `cd backend && npm start`
5. Add all environment variables
6. Deploy

## Support
For issues or questions:
1. Check this setup guide
2. Review error messages in console
3. Check API documentation at /api-docs
4. Verify environment variables are set correctly

## License
ISC
