# ATS Resume Analyzer - Full Stack Application

A comprehensive AI-powered resume analysis platform that helps job seekers optimize their resumes for Applicant Tracking Systems (ATS).

## Features Delivered

### Public Landing Page
- InternshipHub branded homepage with statistics
- Mission statement and program information
- Login/Register integration
- Responsive design

### User Authentication
- Secure registration and login
- JWT-based authentication
- Password hashing with bcrypt
- Protected routes

### Resume Analysis
- Upload PDF/DOCX resumes
- ATS scoring algorithm with weighted sections:
  - Skills (30%)
  - Keywords (25%)
  - Experience (20%)
  - Formatting (15%)
  - Education (10%)
- Visual score display with progress circles
- Ranking system (percentile-based)
- Interview probability calculator

### Job Description Matching
- Compare resume against job descriptions
- Matched and missing keywords analysis
- AI-powered recruiter feedback
- Improvement suggestions
- Match score calculation

### Resume Comparison
- Compare two resume versions
- Section-by-section analysis
- Improvement tracking
- Detailed insights

### AI Career Coach
- Interactive chat interface
- Resume-context aware responses
- Career guidance
- Quick question suggestions
- Powered by Google Gemini AI

### Additional Features
- Resume heatmap visualization
- Section-wise score breakdown
- File upload with drag-and-drop
- Real-time toast notifications
- Loading states and error handling
- Swagger API documentation

## Technology Stack

### Frontend
- React 18 with Vite
- React Router for navigation
- Axios for API calls
- Custom CSS (no component libraries)
- Context API for state management

### Backend
- Node.js with Express
- MongoDB with Mongoose
- JWT authentication
- Cloudinary for file storage
- Google Gemini AI
- Multer for file uploads
- PDF/DOCX parsing

### Security
- Helmet for HTTP headers
- Rate limiting
- MongoDB sanitization
- CORS protection
- Input validation with Joi
- bcrypt password hashing

## Project Structure

```
ats-resume-analyzer/
├── backend/
│   ├── src/
│   │   ├── config/          # Configuration files
│   │   ├── controllers/     # Route controllers
│   │   ├── models/          # MongoDB models
│   │   ├── routes/          # API routes
│   │   ├── services/        # Business logic
│   │   ├── middlewares/     # Custom middleware
│   │   └── utils/           # Utility functions
│   ├── uploads/             # Temporary file storage
│   ├── check-setup.js       # Setup verification script
│   ├── health-check.js      # Server health check
│   ├── test-routes.js       # API route tests
│   └── server.js            # Entry point
├── src/
│   ├── components/          # React components
│   ├── context/             # React context
│   ├── pages/               # Page components
│   ├── services/            # API services
│   └── styles/              # CSS files
├── SETUP.md                 # Detailed setup guide
├── QUICKSTART.md            # Quick start guide
└── PROJECT_README.md        # This file
```

## API Documentation

Complete API documentation available at:
- Local: http://localhost:5000/api-docs
- Interactive Swagger UI with all endpoints

## Database Schema

### User
- name, email, password (hashed)
- role (user/admin)
- timestamps

### Resume
- userId (reference)
- fileUrl (Cloudinary)
- parsedText
- atsScore
- sectionScores (skills, keywords, experience, formatting, education)
- ranking
- interviewProbability
- heatmapData
- timestamps

### JobDescription
- userId (reference)
- text
- keywords
- requiredSkills
- timestamps

### AnalysisResult
- resumeId (reference)
- jdId (reference)
- matchScore
- matchedKeywords
- missingKeywords
- recruiterFeedback
- suggestions
- interviewProbability
- timestamps

## Setup Instructions

### Quick Setup
See QUICKSTART.md for fastest setup method.

### Detailed Setup
See SETUP.md for comprehensive instructions.

### Minimum Requirements
1. Node.js 16+
2. MongoDB (local or Atlas)
3. npm or yarn

### Optional (for full features)
1. Cloudinary account (file uploads)
2. Google Gemini API key (AI features)

## Running the Application

### Development Mode

**Backend:**
```bash
cd backend
npm install
npm run check    # Verify setup
npm start        # Start server
```

**Frontend:**
```bash
npm install
npm run dev      # Start Vite dev server
```

### Production Build

```bash
npm run build    # Build frontend
npm run preview  # Preview production build
```

## Testing

### Backend Health Check
```bash
cd backend
npm run health
```

### API Route Testing
```bash
cd backend
npm run test-routes
```

### Manual Testing
1. Visit http://localhost:3000
2. Register new account
3. Upload resume
4. Test all features

## Troubleshooting

### Registration Not Working

**Check:**
1. Backend is running on port 5000
2. MongoDB is connected
3. .env files exist and configured
4. No CORS errors in browser console

**Fix:**
```bash
cd backend
npm run check      # Verify setup
npm run health     # Check server
npm run test-routes  # Test endpoints
```

### File Upload Fails

**Check:**
1. Cloudinary credentials in backend/.env
2. uploads/ folder exists
3. File is PDF or DOCX
4. File size under 5MB

### AI Features Not Working

**Check:**
1. GEMINI_API_KEY in backend/.env
2. API quota not exceeded
3. Valid API key from Google AI Studio

## Deployment

### Frontend (Vercel/Netlify)
1. Build command: `npm run build`
2. Output directory: `dist`
3. Environment: `VITE_API_BASE_URL`

### Backend (Render/Railway/Heroku)
1. Build: `cd backend && npm install`
2. Start: `cd backend && npm start`
3. Add all environment variables
4. Use MongoDB Atlas for database

## Environment Variables

### Backend (.env)
```
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://...
JWT_SECRET=...
JWT_EXPIRE=7d
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
GEMINI_API_KEY=...
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env)
```
VITE_API_BASE_URL=http://localhost:5000/api
```

## Architecture Decisions

### Frontend
- **No TypeScript**: Pure JavaScript for simplicity
- **Custom CSS**: No component libraries, full design control
- **Context API**: Lightweight state management
- **Vite**: Fast build tool and dev server

### Backend
- **MVC Pattern**: Clear separation of concerns
- **Service Layer**: Business logic separated from controllers
- **MongoDB**: Flexible schema for resume data
- **Cloudinary**: Reliable file storage solution
- **Gemini AI**: Powerful AI capabilities

### Security
- **JWT**: Stateless authentication
- **bcrypt**: Industry-standard password hashing
- **Helmet**: HTTP security headers
- **Rate Limiting**: Prevent abuse
- **Input Validation**: Joi schemas

## Performance Optimizations

1. Lazy loading for routes
2. Optimized images and assets
3. Efficient database queries
4. Cached static resources
5. Minified production builds

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Known Limitations

1. AI features require Google Gemini API key
2. File uploads require Cloudinary account
3. Resume parsing quality depends on file format
4. ATS scoring is algorithmic, not human-validated

## Future Enhancements

- Resume templates
- Cover letter generation
- LinkedIn profile optimization
- Multiple resume versions
- Team collaboration features
- Advanced analytics dashboard
- Email notifications
- Social auth (Google, LinkedIn)

## Contributing

This is a portfolio/educational project. For production use:
1. Add comprehensive tests
2. Implement CI/CD pipeline
3. Add monitoring and logging
4. Enhance error handling
5. Add rate limiting per user
6. Implement caching layer

## License

ISC

## Support

For issues:
1. Check SETUP.md and QUICKSTART.md
2. Review error messages carefully
3. Verify environment variables
4. Check API documentation

## Credits

Built with modern web technologies and best practices for educational purposes.
