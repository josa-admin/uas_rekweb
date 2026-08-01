import express from 'express';
import { getAllEvents, getEventById, createEvent, updateEvent, deleteEvent } from '../controllers/eventController.js';
import { protectAdmin } from '../middleware/authMiddleware.js';
import { upload } from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.get('/', getAllEvents);
router.get('/:id', getEventById);
router.post('/', protectAdmin, upload.single('poster'), createEvent);
router.put('/:id', protectAdmin, upload.single('poster'), updateEvent);
router.delete('/:id', protectAdmin, deleteEvent);

export default router;