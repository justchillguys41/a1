import express from 'express';
import { register, login, getProfile } from '../controllers/auth.controller.js';
import { protect } from '../middlewares/auth.js';
import { validate, schemas } from '../middlewares/validation.js';

const router = express.Router();

router.post('/register', validate(schemas.register), register);

router.post('/login', validate(schemas.login), login);

router.get('/profile', protect, getProfile);

export default router;
