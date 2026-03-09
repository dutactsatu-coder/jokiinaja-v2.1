require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/database');

// Connect to Database
connectDB();

const app = express();

// Middleware
app.use(cors()); // Allow requests from the frontend
app.use(express.json()); // To parse JSON bodies

// Basic Route
app.get('/', (req, res) => {
  res.send('JokiinAja Backend API is running...');
});

// --- API Routes (to be implemented later) ---
// const authRoutes = require('./routes/authRoutes');
// const serviceRoutes = require('./routes/serviceRoutes');
// const testimonialRoutes = require('./routes/testimonialRoutes');
//
// app.use('/api/auth', authRoutes);
// app.use('/api/services', serviceRoutes);
// app.use('/api/testimonials', testimonialRoutes);


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
