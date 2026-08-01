import express from 'express';
import { getArticles, createArticle } from '../controllers/articleController.js';
import { protectAdmin } from '../middleware/authMiddleware.js';
import { upload } from '../middleware/uploadMiddleware.js';

const router = express.Router();
router.get('/', getArticles);
router.post('/', protectAdmin, upload.single('image'), createArticle);

export default router;