/**
 * middleware/validate.js
 * ─────────────────────────────────────────────────────────
 * Express-validator middleware for validating request bodies
 * before they reach the controller.
 *
 * This is extra validation on top of Mongoose schema validation.
 * Express-validator catches problems before the DB is even touched,
 * giving faster and cleaner error responses.
 * ─────────────────────────────────────────────────────────
 */
const { body, validationResult } = require('express-validator');

/**
 * validateRecipe
 * Array of validation rules for creating/updating a recipe.
 * Used as middleware in the route definitions.
 */
const validateRecipe = [
  body('title')
    .optional()
    .trim()
    .notEmpty().withMessage('Title cannot be empty')
    .isLength({ max: 100 }).withMessage('Title cannot exceed 100 characters'),

  body('description')
    .optional()
    .trim()
    .notEmpty().withMessage('Description cannot be empty')
    .isLength({ max: 500 }).withMessage('Description cannot exceed 500 characters'),

  body('category')
    .optional()
    .isIn(['Breakfast', 'Lunch', 'Dinner', 'Snack', 'Dessert', 'Beverage', 'Other'])
    .withMessage('Category must be one of: Breakfast, Lunch, Dinner, Snack, Dessert, Beverage, Other'),

  body('difficulty')
    .optional()
    .isIn(['Easy', 'Medium', 'Hard'])
    .withMessage('Difficulty must be: Easy, Medium, or Hard'),

  body('prepTime')
    .optional()
    .isInt({ min: 0 }).withMessage('Prep time must be a non-negative integer'),

  body('cookTime')
    .optional()
    .isInt({ min: 0 }).withMessage('Cook time must be a non-negative integer'),

  body('servings')
    .optional()
    .isInt({ min: 1 }).withMessage('Servings must be at least 1'),

  body('calories')
    .optional()
    .isInt({ min: 0 }).withMessage('Calories must be a non-negative integer'),

  body('ingredients')
    .optional()
    .isArray({ min: 1 }).withMessage('Ingredients must be a non-empty array'),

  body('ingredients.*.name')
    .optional()
    .trim()
    .notEmpty().withMessage('Each ingredient must have a name'),

  body('ingredients.*.quantity')
    .optional()
    .trim()
    .notEmpty().withMessage('Each ingredient must have a quantity'),

  body('instructions')
    .optional()
    .isArray({ min: 1 }).withMessage('Instructions must be a non-empty array'),

  body('isVegetarian')
    .optional()
    .isBoolean().withMessage('isVegetarian must be true or false'),

  body('isVegan')
    .optional()
    .isBoolean().withMessage('isVegan must be true or false'),

  body('isGlutenFree')
    .optional()
    .isBoolean().withMessage('isGlutenFree must be true or false'),
];

/**
 * validateRequest
 * Checks if any validation errors were found.
 * If yes → returns 400 with all error messages.
 * If no  → calls next() to proceed to the controller.
 *
 * Use this as the LAST item in the middleware array for a route.
 */
const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors:  errors.array().map(e => ({ field: e.path, message: e.msg })),
    });
  }
  next();
};

module.exports = { validateRecipe, validateRequest };
