const express = require('express');
const app = express();
const mongoose = require('mongoose');
const cors = require('cors');
const cookieParser = require('cookie-parser');
require('dotenv').config();

const authRoute = require('./routes/authRoute');
const eventRoute = require('./routes/eventRoutes')
const clubRoute = require('./routes/clubRoutes');
const placementRoute = require('./routes/placementRoutes');
const studentDashboardRoute = require('./routes/studentDashboardRoute');
const adminDashboardRoute = require('./routes/adminDashboardRoute');

const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());
app.use(cookieParser());
app.use('/uploads', express.static('uploads'));

// Routes
app.use('/api/auth', authRoute);
app.use('/api/events', eventRoute); // ✅ this should match your frontend URL
app.use('/api/clubs', clubRoute);
app.use('/api/placements', placementRoute);
app.use('/api/student/dashboard', studentDashboardRoute);
app.use('/api/admin/dashboard', adminDashboardRoute);

// Test route
app.get('/', (req, res) => {
  res.send('CampusPathway backend running');
});

// Connect DB and start server
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Database is connected successfully');
    app.listen(PORT, () => {
      console.log(`App is running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Database connection error:', err);
  }
};

connectDB();
