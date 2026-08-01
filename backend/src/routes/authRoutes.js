import express from 'express';
import { loginAdmin, getProfile } from '../controllers/authController.js';
import { protectAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();
router.post('/login', loginAdmin);
router.get('/profile', protectAdmin, getProfile);

export default router;