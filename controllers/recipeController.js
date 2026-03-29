/**
 * controllers/recipeController.js
 * ─────────────────────────────────────────────────────────
 * CONTROLLER layer in the MVC pattern.
 *
 * Contains all business logic for the 5 CRUD operations:
 *   createRecipe   → POST   /api/recipes
 *   getAllRecipes   → GET    /api/recipes
 *   getRecipeById  → GET    /api/recipes/:id
 *   updateRecipe   → PUT    /api/recipes/:id
 *   deleteRecipe   → DELETE /api/recipes/:id
 *
 * Each function follows the same pattern:
 *   1. Extract data from request
 *   2. Interact with the Model (Recipe)
 *   3. Send a structured JSON response
 *   4. Handle errors with try/catch
 * ─────────────────────────────────────────────────────────
 */
const Recipe = require('../models/Recipe');

// ─────────────────────────────────────────────────────────
// Helper: send a consistent error response
// ─────────────────────────────────────────────────────────
const sendError = (res, statusCode, message, details = null) => {
  const response = { success: false, message };
  if (details) response.errors = details;
  return res.status(statusCode).json(response);
};

// ─────────────────────────────────────────────────────────
// @desc    Create a new recipe
// @route   POST /api/recipes
// @access  Public
// ─────────────────────────────────────────────────────────
const createRecipe = async (req, res) => {
  try {
    // Extract recipe data from request body
    const {
      title, description, category, cuisine, difficulty,
      prepTime, cookTime, servings, ingredients, instructions,
      imageUrl, tags, author, isVegetarian, isVegan,
      isGlutenFree, calories,
    } = req.body;

    // Create a new Recipe document using Mongoose model
    const recipe = await Recipe.create({
      title, description, category, cuisine, difficulty,
      prepTime, cookTime, servings, ingredients, instructions,
      imageUrl, tags, author, isVegetarian, isVegan,
      isGlutenFree, calories,
    });

    // 201 Created — return the newly created recipe
    res.status(201).json({
      success: true,
      message: 'Recipe created successfully',
      data:    recipe,
    });
  } catch (error) {
    // Mongoose validation error (e.g. missing required fields)
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(e => e.message);
      return sendError(res, 400, 'Validation failed', messages);
    }
    // Duplicate key error (e.g. duplicate title if unique index exists)
    if (error.code === 11000) {
      return sendError(res, 400, 'A recipe with that title already exists');
    }
    sendError(res, 500, 'Server error while creating recipe', error.message);
  }
};

// ─────────────────────────────────────────────────────────
// @desc    Get all recipes (with filtering, sorting, pagination)
// @route   GET /api/recipes
// @access  Public
//
// Query params supported:
//   category=Dinner
//   difficulty=Easy
//   cuisine=Italian
//   search=pasta          (text search on title)
//   isVegetarian=true
//   page=1&limit=10       (pagination)
//   sortBy=createdAt&order=desc
// ─────────────────────────────────────────────────────────
const getAllRecipes = async (req, res) => {
  try {
    const {
      category, difficulty, cuisine, search,
      isVegetarian, isVegan, isGlutenFree,
      page = 1, limit = 10,
      sortBy = 'createdAt', order = 'desc',
    } = req.query;

    // Build filter object dynamically
    const filter = {};

    if (category)     filter.category    = category;
    if (difficulty)   filter.difficulty  = difficulty;
    if (cuisine)      filter.cuisine     = { $regex: cuisine, $options: 'i' };
    if (isVegetarian) filter.isVegetarian = isVegetarian === 'true';
    if (isVegan)      filter.isVegan      = isVegan === 'true';
    if (isGlutenFree) filter.isGlutenFree = isGlutenFree === 'true';

    // Text search on title field (case-insensitive)
    if (search) {
      filter.title = { $regex: search, $options: 'i' };
    }

    // Pagination
    const pageNum  = Math.max(1, parseInt(page));
    const limitNum = Math.min(50, Math.max(1, parseInt(limit))); // max 50 per page
    const skip     = (pageNum - 1) * limitNum;

    // Sorting  e.g. sortBy=title&order=asc
    const sortOrder = order === 'asc' ? 1 : -1;
    const sortObj   = { [sortBy]: sortOrder };

    // Execute query
    const [recipes, total] = await Promise.all([
      Recipe.find(filter).sort(sortObj).skip(skip).limit(limitNum),
      Recipe.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      message: 'Recipes retrieved successfully',
      count:   recipes.length,
      total,
      page:    pageNum,
      pages:   Math.ceil(total / limitNum),
      data:    recipes,
    });
  } catch (error) {
    sendError(res, 500, 'Server error while retrieving recipes', error.message);
  }
};

// ─────────────────────────────────────────────────────────
// @desc    Get a single recipe by MongoDB _id
// @route   GET /api/recipes/:id
// @access  Public
// ─────────────────────────────────────────────────────────
const getRecipeById = async (req, res) => {
  try {
    const recipe = await Recipe.findById(req.params.id);

    // If no document found with that ID
    if (!recipe) {
      return sendError(res, 404, `Recipe with ID "${req.params.id}" not found`);
    }

    res.status(200).json({
      success: true,
      message: 'Recipe retrieved successfully',
      data:    recipe,
    });
  } catch (error) {
    // CastError happens when the ID format is invalid (not a valid ObjectId)
    if (error.name === 'CastError') {
      return sendError(res, 400, `Invalid recipe ID format: "${req.params.id}"`);
    }
    sendError(res, 500, 'Server error while retrieving recipe', error.message);
  }
};

// ─────────────────────────────────────────────────────────
// @desc    Update a recipe by ID
// @route   PUT /api/recipes/:id
// @access  Public
//
// Supports partial updates — only fields present in req.body
// are updated. All other fields remain unchanged.
// ─────────────────────────────────────────────────────────
const updateRecipe = async (req, res) => {
  try {
    // findByIdAndUpdate options:
    //   new:            true  → return the updated document (not the old one)
    //   runValidators:  true  → run schema validators on the update
    const recipe = await Recipe.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!recipe) {
      return sendError(res, 404, `Recipe with ID "${req.params.id}" not found`);
    }

    res.status(200).json({
      success: true,
      message: 'Recipe updated successfully',
      data:    recipe,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(e => e.message);
      return sendError(res, 400, 'Validation failed', messages);
    }
    if (error.name === 'CastError') {
      return sendError(res, 400, `Invalid recipe ID format: "${req.params.id}"`);
    }
    sendError(res, 500, 'Server error while updating recipe', error.message);
  }
};

// ─────────────────────────────────────────────────────────
// @desc    Delete a recipe by ID
// @route   DELETE /api/recipes/:id
// @access  Public
// ─────────────────────────────────────────────────────────
const deleteRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.findByIdAndDelete(req.params.id);

    if (!recipe) {
      return sendError(res, 404, `Recipe with ID "${req.params.id}" not found`);
    }

    res.status(200).json({
      success: true,
      message: 'Recipe deleted successfully',
      data:    { id: req.params.id, title: recipe.title },
    });
  } catch (error) {
    if (error.name === 'CastError') {
      return sendError(res, 400, `Invalid recipe ID format: "${req.params.id}"`);
    }
    sendError(res, 500, 'Server error while deleting recipe', error.message);
  }
};

// Export all 5 controller functions
module.exports = {
  createRecipe,
  getAllRecipes,
  getRecipeById,
  updateRecipe,
  deleteRecipe,
};
