import Feedback from '../models/Feedback.js';

// @desc    Submit new feedback
// @route   POST /api/feedback/submit
// @access  Public
export const submitFeedback = async (req, res) => {
  try {
    const { name, email, feedback, rating } = req.body;
    
    const newFeedback = new Feedback({
      name,
      email,
      feedback,
      rating: rating || null
    });
    
    await newFeedback.save();
    
    res.status(201).json({
      success: true,
      message: 'Feedback submitted successfully!',
      data: {
        id: newFeedback._id,
        name: newFeedback.name,
        email: newFeedback.email,
        feedback: newFeedback.feedback,
        rating: newFeedback.rating,
        submittedAt: newFeedback.submittedAt
      }
    });
  } catch (error) {
    console.error('Submit error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error. Please try again later.'
    });
  }
};

// @desc    Get all feedback
// @route   GET /api/feedback/all
// @access  Public
export const getAllFeedback = async (req, res) => {
  try {
    const { limit = 50, page = 1 } = req.query;
    const skip = (page - 1) * limit;
    
    const feedbacks = await Feedback.find()
      .sort({ submittedAt: -1 })
      .limit(parseInt(limit))
      .skip(skip);
    
    const total = await Feedback.countDocuments();
    
    res.status(200).json({
      success: true,
      count: feedbacks.length,
      total,
      data: feedbacks
    });
  } catch (error) {
    console.error('Fetch error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch feedback'
    });
  }
};

// @desc    Get single feedback by ID
// @route   GET /api/feedback/:id
// @access  Public
export const getFeedbackById = async (req, res) => {
  try {
    const feedback = await Feedback.findById(req.params.id);
    
    if (!feedback) {
      return res.status(404).json({
        success: false,
        message: 'Feedback not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: feedback
    });
  } catch (error) {
    console.error('Fetch by ID error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch feedback'
    });
  }
};

// @desc    Update feedback status (admin only - can be extended)
// @route   PUT /api/feedback/:id
// @access  Private (would add auth later)
export const updateFeedbackStatus = async (req, res) => {
  try {
    const { status } = req.body;
    
    const feedback = await Feedback.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    
    if (!feedback) {
      return res.status(404).json({
        success: false,
        message: 'Feedback not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Feedback updated successfully',
      data: feedback
    });
  } catch (error) {
    console.error('Update error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update feedback'
    });
  }
};

// @desc    Delete feedback
// @route   DELETE /api/feedback/:id
// @access  Private (would add auth later)
export const deleteFeedback = async (req, res) => {
  try {
    const feedback = await Feedback.findByIdAndDelete(req.params.id);
    
    if (!feedback) {
      return res.status(404).json({
        success: false,
        message: 'Feedback not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Feedback deleted successfully'
    });
  } catch (error) {
    console.error('Delete error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete feedback'
    });
  }
};

// @desc    Get feedback statistics
// @route   GET /api/feedback/stats/dashboard
// @access  Public
export const getFeedbackStats = async (req, res) => {
  try {
    const total = await Feedback.countDocuments();
    const averageRating = await Feedback.aggregate([
      { $match: { rating: { $ne: null } } },
      { $group: { _id: null, avgRating: { $avg: '$rating' } } }
    ]);
    
    const statusCounts = await Feedback.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);
    
    res.status(200).json({
      success: true,
      data: {
        total,
        averageRating: averageRating[0]?.avgRating || 0,
        statusCounts
      }
    });
  } catch (error) {
    console.error('Stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch statistics'
    });
  }
};