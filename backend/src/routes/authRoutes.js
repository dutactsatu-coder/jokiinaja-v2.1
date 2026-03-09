const express = require('express');
const router = express.Router();
const { loginUser, registerUser } = require('../controllers/authController');

router.post('/login', loginUser);
// The register route should be used only for initial setup and then disabled or protected.
router.post('/register', registerUser);

module.exports = router;
