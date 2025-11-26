const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema({
  __v: {
    type: Number,
    select: false
  },
  title: {
    type: String,
    required: true,
    min: 3,
    max: 255
  },
  content: {
    type: String,
    required: true,
    min: 10,
    max: 1024
  },
  status: {
    type: String,
    default: 'pending',
    enum: ['pending', 'resolved']
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update updatedAt field whenever the document is saved
feedbackSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Feedback', feedbackSchema);
