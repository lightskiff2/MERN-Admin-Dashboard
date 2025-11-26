const router = require('express').Router();
const {
  verifiedFunction: ensureAuth,
  checkAdmin
} = require('./verifyJwtToken');
const {
  getAllFeedbacks,
  getSingleFeedback,
  createFeedbackAction,
  editFeedbackAction,
  deleteFeedbackAction
} = require('../controllers/feedbackController');

// All feedback routes
router.get('/', ensureAuth, getAllFeedbacks);
router.get('/single/:id', ensureAuth, getSingleFeedback);

// Admin routes
router.post('/create', [ensureAuth, checkAdmin], createFeedbackAction);
router.patch('/edit', [ensureAuth, checkAdmin], editFeedbackAction);
router.delete('/delete/:id', [ensureAuth, checkAdmin], deleteFeedbackAction);

module.exports = router;
