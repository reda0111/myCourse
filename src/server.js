/**
 * Full Stack JavaScript Learning Application
 * Backend Server with Express.js
 */

const express = require('express');
const path = require('path');

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 3000;

// ============================================
// MIDDLEWARE
// ============================================

// Static file serving (CSS, JS, images from public folder)
app.use(express.static(path.join(__dirname, '../public')));

// Parse JSON and URL-encoded request bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.path}`);
  next();
});

// ============================================
// ROUTES - API Endpoints
// ============================================

// GET /api/hello - Simple greeting endpoint
app.get('/api/hello', (req, res) => {
  res.json({
    message: 'مرحبا بك في تطبيق Full Stack JavaScript!',
    timestamp: new Date().toISOString(),
    status: 'success'
  });
});

// GET /api/data - Sample data endpoint
app.get('/api/data', (req, res) => {
  const data = {
    topics: [
      'HTML & CSS Basics',
      'JavaScript Fundamentals',
      'DOM Manipulation',
      'Async & Promises',
      'Express & Backend',
      'REST APIs',
      'Databases',
      'Full Stack Architecture'
    ],
    level: 'Beginner to Intermediate'
  };
  res.json(data);
});

// POST /api/message - Echo endpoint to receive data
app.post('/api/message', (req, res) => {
  const { message } = req.body;
  
  if (!message) {
    return res.status(400).json({
      error: 'Message is required',
      status: 'error'
    });
  }

  res.json({
    received: message,
    processed: message.toUpperCase(),
    timestamp: new Date().toISOString(),
    status: 'success'
  });
});

// GET / - Serve main HTML page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// ============================================
// ERROR HANDLING
// ============================================

// 404 Not Found handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Route not found',
    path: req.path,
    method: req.method
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  res.status(500).json({
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
  });
});

// ============================================
// START SERVER
// ============================================

app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════╗
║   Full Stack JS Learning Application      ║
║   Server started successfully!             ║
╠════════════════════════════════════════════╣
║   URL: http://localhost:${PORT}                  ║
║   Environment: ${process.env.NODE_ENV || 'development'}          ║
║   Press Ctrl+C to stop                     ║
╚════════════════════════════════════════════╝
  `);
});

module.exports = app;
