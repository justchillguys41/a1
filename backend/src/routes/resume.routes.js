import express from 'express';
import {
  uploadResume,
  getResumes,
  getResumeById,
  analyzeResumeWithJD,
  compareResumes,
} from '../controllers/resume.controller.js';
import { protect } from '../middlewares/auth.js';
import { validate, schemas } from '../middlewares/validation.js';
import upload from '../utils/multerConfig.js';

const router = express.Router();

router.post('/upload', protect, upload.single('resume'), uploadResume);

router.get('/', protect, getResumes);

router.get('/:id', protect, getResumeById);

router.post('/analyze', protect, validate(schemas.analyze), analyzeResumeWithJD);

router.post('/compare', protect, validate(schemas.compare), compareResumes);

export default router;
