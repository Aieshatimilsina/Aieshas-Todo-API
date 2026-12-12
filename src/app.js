/**
 * app.js
 * Creates and configures the Express application.
 * Middleware order matters: parsers -> routes -> 404 -> error handler.
 */

const express = require('express');
const taskRoutes = require('./routes/taskRoutes');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// --- Global middleware ---
// Parse incoming JSON request bodies safely
app.use(express.json());

// Tiny request logger (helpful while developing and for the walkthrough video)
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} | ${req.method} ${req.originalUrl}`);
  next();
});

// Simple root route so a browser check confirms the server is alive
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: "Aiesha's To-Do List API is running",
  });
});

// --- API routes ---
app.use('/api/tasks', taskRoutes);

// --- 404 for unknown routes ---
app.use(notFound);

// --- Global error handler (must be registered last) ---
app.use(errorHandler);

module.exports = app;
