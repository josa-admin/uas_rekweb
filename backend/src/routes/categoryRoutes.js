import express from 'express';
import { getCategories, createCategory } from '../controllers/categoryController.js';
import { protectAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();
router.get('/', getCategories);
router.post('/', protectAdmin, createCategory);

export default router;