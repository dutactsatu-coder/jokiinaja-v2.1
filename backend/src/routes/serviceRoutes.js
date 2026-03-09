const express = require('express');
const router = express.Router();
const { getServices, addService, updateService, deleteService } = require('../controllers/serviceController');
const { authenticate, authorizeAdmin } = require('../middleware/auth');

router.get('/', getServices);
router.post('/', authenticate, authorizeAdmin, addService);
router.put('/:id', authenticate, authorizeAdmin, updateService);
router.delete('/:id', authenticate, authorizeAdmin, deleteService);

module.exports = router;