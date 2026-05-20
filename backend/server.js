/**
 * KisanMitra – Backend Server
 * Stack: Node.js + Express + MongoDB
 * Architecture: MVC Pattern
 */

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

/* ========================
   MIDDLEWARE
======================== */
app.use(helmet({ contentSecurityPolicy: false })); // Security headers
app.use(cors({
  origin: process.env.FRONTEND_URL || '*',
  credentials: true
}));
app.use(morgan('dev'));                             // HTTP request logger
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

/* ========================
   STATIC FILES (Frontend)
======================== */
app.use(express.static(path.join(__dirname, '../frontend')));

/* ========================
   DATABASE CONNECTION
======================== */
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/kisanmitra', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log('✅ MongoDB connected successfully');
}).catch(err => {
  console.error('❌ MongoDB connection error:', err.message);
  // App continues running without DB (demo mode)
});

/* ========================
   API ROUTES
======================== */
app.use('/api/auth',     require('./routes/authRoutes'));
app.use('/api/advisory', require('./routes/advisoryRoutes'));
app.use('/api/weather',  require('./routes/weatherRoutes'));
app.use('/api/chatbot',  require('./routes/chatbotRoutes'));
app.use('/api/admin',    require('./routes/adminRoutes'));
app.use('/api/crops',    require('./routes/cropRoutes'));

/* ========================
   HEALTH CHECK
======================== */
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'KisanMitra API is running',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
  });
});

/* ========================
   SERVE FRONTEND (SPA)
======================== */
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

/* ========================
   ERROR HANDLER
======================== */
app.use((err, req, res, next) => {
  console.error('Server Error:', err.stack);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' ? { stack: err.stack } : {})
  });
});

/* ========================
   START SERVER
======================== */
app.listen(PORT, () => {
  console.log(`
  🌿 KisanMitra Server Running
  ━━━━━━━━━━━━━━━━━━━━━━━━━━━
  🌐 URL:      http://localhost:${PORT}
  📊 API:      http://localhost:${PORT}/api/health
  🗃️  Mode:    ${process.env.NODE_ENV || 'development'}
  `);
});

module.exports = app;
