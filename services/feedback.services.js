const Feedback = require('../models/Feedback');

const getFeedbacks = async (query) => {
  try {
    const feedbacks = await Feedback.find(query).sort({ createdAt: -1 });
    return feedbacks;
  } catch (err) {
    throw Error(err);
  }
};

const getFeedback = async (query) => {
  try {
    const feedback = await Feedback.findOne(query);
    if (!feedback) {
      throw Error('Feedback not found');
    }
    return feedback;
  } catch (err) {
    throw Error(err);
  }
};

const createFeedback = async (data) => {
  try {
    const feedback = new Feedback(data);
    await feedback.save();
    return feedback;
  } catch (err) {
    throw Error(err);
  }
};

const updateFeedback = async (query, newData) => {
  try {
    const feedback = await Feedback.findOneAndUpdate(query, newData, {
      new: true,
      runValidators: true
    });
    if (!feedback) {
      throw Error('Feedback not found');
    }
    return feedback;
  } catch (err) {
    throw Error(err);
  }
};

const deleteFeedback = async (query) => {
  try {
    const feedback = await Feedback.findOneAndDelete(query);
    if (!feedback) {
      throw Error('Feedback not found');
    }
    return feedback;
  } catch (err) {
    throw Error(err);
  }
};

module.exports = {
  getFeedbacks,
  getFeedback,
  createFeedback,
  updateFeedback,
  deleteFeedback
};
