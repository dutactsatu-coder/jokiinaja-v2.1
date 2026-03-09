const mongoose = require('mongoose');

const ServiceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  icon: {
    type: String,
    default: '📑',
  },
  price: {
    type: Number,
    required: true,
  },
  priceUnit: {
    type: String,
    enum: ['halaman', 'slide'],
    required: true,
  },
  expressCost: {
    type: Number,
    required: true,
  },
  features: {
    type: [String],
    required: true,
  },
  // To control visibility on the frontend
  isActive: {
      type: Boolean,
      default: true,
  }
});

module.exports = mongoose.model('Service', ServiceSchema);
