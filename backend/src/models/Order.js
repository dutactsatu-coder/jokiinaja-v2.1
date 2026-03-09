const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
  // This could be a simple string or a reference if services are stored in DB
  serviceName: {
    type: String,
    required: true,
  },
  units: {
    type: Number,
    required: true,
  },
  isExpress: {
    type: Boolean,
    default: false,
  },
  discountCode: {
    type: String,
    trim: true,
  },
  totalPrice: {
    type: Number,
    required: true,
  },
  // We can expand this with more customer details later
  customerContact: {
    type: String,
    required: [true, 'Please provide contact information (e.g., WhatsApp number)'],
  },
  // To track the order status
  status: {
    type: String,
    enum: ['Pending', 'In Progress', 'Completed', 'Cancelled'],
    default: 'Pending',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Order', OrderSchema);
