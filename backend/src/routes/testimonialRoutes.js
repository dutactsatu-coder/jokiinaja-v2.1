const express = require('express');
const router = express.Router();
const {
  getTestimonials,
  createTestimonial,
  getAllTestimonials,
  approveTestimonial,
  deleteTestimonial,
} = require('../controllers/testimonialController');
const { protect, admin } = require('../middleware/auth'); // Placeholder auth

// Public routes
router.route('/').get(getTestimonials).post(createTestimonial);

// Admin routes
// The protect and admin middleware will be properly implemented with JWT later
router.route('/all').get(protect, admin, getAllTestimonials);
router.route('/:id/approve').put(protect, admin, approveTestimonial);
router.route('/:id').delete(protect, admin, deleteTestimonial);

module.exports = router;
