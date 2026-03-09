const mongoose = require('mongoose');

const TestimonialSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a name'],
    trim: true,
  },
  text: {
    type: String,
    required: [true, 'Please provide testimonial text'],
  },
  rating: {
    type: Number,
    min: 1,
    max: 5,
  },
  // Admin can approve testimonials before they are shown on the site
  approved: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Testimonial', TestimonialSchema);
