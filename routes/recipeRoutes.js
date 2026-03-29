/**
 * routes/recipeRoutes.js
 * ─────────────────────────────────────────────────────────
 * Defines all recipe API routes and maps them to controllers.
 * Also applies validation middleware before each route handler.
 *
 * Route map:
 *   POST   /api/recipes          → createRecipe
 *   GET    /api/recipes          → getAllRecipes
 *   GET    /api/recipes/:id      → getRecipeById
 *   PUT    /api/recipes/:id      → updateRecipe
 *   DELETE /api/recipes/:id      → deleteRecipe
 * ─────────────────────────────────────────────────────────
 */
const express    = require('express');
const router     = express.Router();

// Import controller functions
const {
  createRecipe,
  getAllRecipes,
  getRecipeById,
  updateRecipe,
  deleteRecipe,
} = require('../controllers/recipeController');

// Import validation middleware
const { validateRecipe, validateRequest } = require('../middleware/validate');

// ── Routes ──────────────────────────────────────────────

/**
 * @route   POST /api/recipes
 * @desc    Create a new recipe
 * @body    { title, description, category, cuisine, difficulty,
 *            prepTime, cookTime, servings, ingredients, instructions,
 *            imageUrl, tags, author, isVegetarian, isVegan,
 *            isGlutenFree, calories }
 * @returns 201 + created recipe
 */
router.post(
  '/',
  validateRecipe,    // Run validation rules
  validateRequest,   // Check for errors → 400 if any
  createRecipe       // Controller
);

/**
 * @route   GET /api/recipes
 * @desc    Get all recipes (with optional query filters)
 * @query   category, difficulty, cuisine, search, isVegetarian,
 *          isVegan, isGlutenFree, page, limit, sortBy, order
 * @returns 200 + array of recipes + pagination info
 */
router.get('/', getAllRecipes);

/**
 * @route   GET /api/recipes/:id
 * @desc    Get a single recipe by MongoDB ObjectId
 * @param   id — MongoDB _id of the recipe
 * @returns 200 + recipe object  OR  404 if not found
 */
router.get('/:id', getRecipeById);

/**
 * @route   PUT /api/recipes/:id
 * @desc    Update a recipe (partial update supported)
 * @param   id — MongoDB _id of the recipe
 * @body    Any subset of recipe fields to update
 * @returns 200 + updated recipe  OR  404 if not found
 */
router.put(
  '/:id',
  validateRecipe,
  validateRequest,
  updateRecipe
);

/**
 * @route   DELETE /api/recipes/:id
 * @desc    Delete a recipe by ID
 * @param   id — MongoDB _id of the recipe
 * @returns 200 + deleted recipe info  OR  404 if not found
 */
router.delete('/:id', deleteRecipe);

module.exports = router;
