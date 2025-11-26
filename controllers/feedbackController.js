const {
  getFeedbacks,
  getFeedback,
  createFeedback,
  updateFeedback,
  deleteFeedback
} = require('../services/feedback.services');

const {
  feedbackValidation,
  feedbackEditValidation
} = require('../utils/validation');

const validation = {
  feedback: feedbackValidation,
  editFeedback: feedbackEditValidation
};

const handleValidation = (body, res, type) => {
  const { error } = validation[type](body);

  if (error) {
    throw Error(error.details[0].message);
  }
};

const getAllFeedbacks = async (req, res) => {
  try {
    const feedbacks = await getFeedbacks({});
    return res.status(200).json({ data: feedbacks });
  } catch (err) {
    return res.status(400).json({ error_msg: err.message });
  }
};

const getSingleFeedback = async (req, res) => {
  try {
    const feedback = await getFeedback({ _id: req.params.id });
    return res.status(200).json({ data: feedback });
  } catch (err) {
    return res.status(400).json({ error_msg: err.message });
  }
};

const createFeedbackAction = async (req, res) => {
  try {
    handleValidation(req.body, res, 'feedback');
    const feedback = await createFeedback(req.body);
    return res.status(201).json({ data: feedback });
  } catch (err) {
    return res.status(400).json({ error_msg: err.message });
  }
};

const editFeedbackAction = async (req, res) => {
  try {
    handleValidation(req.body, res, 'editFeedback');
    const { _id } = req.body;
    const feedback = await updateFeedback({ _id }, req.body);
    return res.json({ data: feedback });
  } catch (err) {
    return res.status(400).json({ error_msg: err.message });
  }
};

const deleteFeedbackAction = async (req, res) => {
  try {
    const feedback = await deleteFeedback({ _id: req.params.id });
    return res.json({ data: 'Success' });
  } catch (err) {
    return res.status(400).json({ error_msg: err.message });
  }
};

module.exports = {
  getAllFeedbacks,
  getSingleFeedback,
  createFeedbackAction,
  editFeedbackAction,
  deleteFeedbackAction
};
