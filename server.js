/**
 * server.js
 * ─────────────────────────────────────────────────────────
 * Main entry point for the Recipes API server.
 *
 * Responsibilities:
 *  1. Load environment variables
 *  2. Connect to MongoDB
 *  3. Configure Express middleware
 *  4. Mount routes
 *  5. Start HTTP server
 * ─────────────────────────────────────────────────────────
 */

// Load .env variables FIRST — before importing anything else
require('dotenv').config();

const express      = require('express');
const cors         = require('cors');
const morgan       = require('morgan');
const connectDB    = require('./config/db');
const recipeRoutes = require('./routes/recipeRoutes');
const errorHandler = require('./middleware/errorHandler');

// ── Connect to MongoDB ───────────────────────────────────
connectDB();

// ── Create Express app ───────────────────────────────────
const app = express();

// ── Global Middleware ────────────────────────────────────

// Enable CORS — allows requests from any origin
// In production, replace '*' with your frontend URL
app.use(cors());

// Parse incoming JSON request bodies
app.use(express.json());

// Parse URL-encoded bodies (for form submissions)
app.use(express.urlencoded({ extended: true }));

// HTTP request logger — 'dev' format in development, 'combined' in production
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));

// ── Routes ───────────────────────────────────────────────

// Health check — useful for Render and other deploy platforms
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: '🍴 Recipes API is running!',
    version: '1.0.0',
    endpoints: {
      getAllRecipes:  'GET    /api/recipes',
      createRecipe:  'POST   /api/recipes',
      getRecipeById: 'GET    /api/recipes/:id',
      updateRecipe:  'PUT    /api/recipes/:id',
      deleteRecipe:  'DELETE /api/recipes/:id',
    },
  });
});

// All recipe API routes — mounted at /api/recipes
app.use('/api/recipes', recipeRoutes);

// Handle unknown routes — 404
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// ── Global Error Handler ─────────────────────────────────
// Must be registered LAST — after all routes
app.use(errorHandler);

// ── Start Server ─────────────────────────────────────────
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📍 Local: http://localhost:${PORT}`);
  console.log(`📍 Environment: ${process.env.NODE_ENV || 'development'}`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('Unhandled Promise Rejection:', err.message);
  process.exit(1);
});
