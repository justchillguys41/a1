# Quick Start Guide

## For First Time Setup

### 1. Install Dependencies

```bash
npm install
cd backend && npm install && cd ..
```

### 2. Configure Backend

```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env` and add your credentials:
- MongoDB URI (local or Atlas)
- JWT Secret (any random string)
- Cloudinary credentials
- Gemini API key

### 3. Configure Frontend

```bash
cp .env.example .env
```

The default configuration points to `http://localhost:5000/api`

### 4. Start Servers

**Terminal 1 - Backend:**
```bash
cd backend
npm start
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

### 5. Access Application

Open http://localhost:3000 in your browser

## Troubleshooting Registration Issues

If registration doesn't work:

### Step 1: Verify Backend is Running
```bash
curl http://localhost:5000
```

Should return JSON with API info.

### Step 2: Check Backend Setup
```bash
cd backend
npm run check
```

This will verify all environment variables and directories.

### Step 3: Test API Directly
```bash
cd backend
npm run test-routes
```

This will test all API endpoints including registration.

### Step 4: Check Browser Console
1. Open browser DevTools (F12)
2. Go to Console tab
3. Try registering
4. Look for any error messages

### Common Errors:

**"Network Error" or "ERR_CONNECTION_REFUSED"**
- Backend is not running
- Start with: `cd backend && npm start`

**"User already exists"**
- Try a different email address
- Or manually delete the user from MongoDB

**"MONGODB_URI is not defined"**
- .env file is missing or incorrectly formatted
- Copy from .env.example and configure

**"JWT_SECRET is not defined"**
- Add JWT_SECRET to backend/.env
- Use any random string: `JWT_SECRET=my_super_secret_key_12345`

## Testing All Routes

To verify all backend routes are working:

```bash
cd backend
npm run test-routes
```

This will:
1. Check if server is running
2. Test user registration
3. Test user login
4. Test get profile
5. Test get resumes

## Minimal Configuration for Testing

If you just want to test the app without AI features:

**backend/.env:**
```env
MONGODB_URI=mongodb://localhost:27017/ats-analyzer
JWT_SECRET=test_secret_key_123
JWT_EXPIRE=7d
CLOUDINARY_CLOUD_NAME=dummy
CLOUDINARY_API_KEY=dummy
CLOUDINARY_API_SECRET=dummy
GEMINI_API_KEY=dummy
```

Note: Resume upload and AI features won't work with dummy credentials, but authentication will.

## Next Steps

Once registration works:
1. Upload a resume (PDF or DOCX)
2. View your ATS score on the dashboard
3. Analyze resume against job descriptions
4. Compare different resume versions
5. Chat with AI career coach

## Need Help?

Check the detailed SETUP.md guide for:
- Getting API keys
- MongoDB setup options
- Deployment instructions
- Full feature documentation
