const Testimonial = require('../models/Testimonial');

// @desc    Get all approved testimonials
// @route   GET /api/testimonials
// @access  Public
const getTestimonials = async (req, res) => {
  try {
    const testimonials = await Testimonial.find({ approved: true }).sort({ createdAt: -1 });
    res.json(testimonials);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Create a new testimonial
// @route   POST /api/testimonials
// @access  Public
const createTestimonial = async (req, res) => {
  const { name, text, rating } = req.body;

  if (!name || !text) {
    return res.status(400).json({ message: 'Name and text are required' });
  }

  try {
    const newTestimonial = new Testimonial({
      name,
      text,
      rating,
    });

    await newTestimonial.save();
    res.status(201).json({ message: 'Testimonial submitted successfully! It will be reviewed by our admin.' });
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get all testimonials (for admin)
// @route   GET /api/testimonials/all
// @access  Private/Admin
const getAllTestimonials = async (req, res) => {
    // We will add admin authentication later
    try {
        const testimonials = await Testimonial.find().sort({ createdAt: -1 });
        res.json(testimonials);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Approve a testimonial
// @route   PUT /api/testimonials/:id/approve
// @access  Private/Admin
const approveTestimonial = async (req, res) => {
    try {
        const testimonial = await Testimonial.findById(req.params.id);
        if (!testimonial) {
            return res.status(404).json({ message: 'Testimonial not found' });
        }
        testimonial.approved = true;
        await testimonial.save();
        res.json({ message: 'Testimonial approved' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

// @desc    Delete a testimonial
// @route   DELETE /api/testimonials/:id
// @access  Private/Admin
const deleteTestimonial = async (req, res) => {
    try {
        const testimonial = await Testimonial.findById(req.params.id);
        if (!testimonial) {
            return res.status(404).json({ message: 'Testimonial not found' });
        }
        await testimonial.remove();
        res.json({ message: 'Testimonial removed' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};


module.exports = {
  getTestimonials,
  createTestimonial,
  getAllTestimonials,
  approveTestimonial,
  deleteTestimonial
};
