import express from 'express';
import {
  rewriteResumeController,
  getRecruiterFeedbackController,
  skillsGapController,
  interviewProbabilityController,
  chatCoachController,
} from '../controllers/ai.controller.js';
import { protect } from '../middlewares/auth.js';
import { validate, schemas } from '../middlewares/validation.js';

const router = express.Router();

router.post('/rewrite', protect, validate(schemas.rewrite), rewriteResumeController);

router.post('/recruiter-feedback', protect, getRecruiterFeedbackController);

router.post('/skills-gap', protect, skillsGapController);

router.post('/interview-probability', protect, interviewProbabilityController);

router.post('/chat-coach', protect, chatCoachController);

export default router;
