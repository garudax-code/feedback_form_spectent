import express from 'express';
import { validateFeedback } from '../middleware/validation.js';
import {
  submitFeedback,
  getAllFeedback,
  getFeedbackById,
  updateFeedbackStatus,
  deleteFeedback,
  getFeedbackStats
} from '../controllers/feedbackController.js';

const router = express.Router();

// Public routes
router.post('/submit', validateFeedback, submitFeedback);
router.get('/all', getAllFeedback);
router.get('/stats', getFeedbackStats);
router.get('/:id', getFeedbackById);

// Admin routes (would add authentication middleware)
router.put('/:id', updateFeedbackStatus);
router.delete('/:id', deleteFeedback);

export default router;