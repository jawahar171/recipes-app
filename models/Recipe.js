/**
 * models/Recipe.js
 * ─────────────────────────────────────────────────────────
 * Mongoose schema and model for the Recipe collection.
 *
 * This is the MODEL layer in the MVC pattern.
 * It defines the shape of recipe documents in MongoDB and
 * includes validation rules for every field.
 * ─────────────────────────────────────────────────────────
 */
const mongoose = require('mongoose');

/**
 * Ingredient sub-schema
 * Each recipe has an array of ingredient objects.
 */
const ingredientSchema = new mongoose.Schema(
  {
    name: {
      type:     String,
      required: [true, 'Ingredient name is required'],
      trim:     true,
    },
    quantity: {
      type:     String,
      required: [true, 'Ingredient quantity is required'],
      trim:     true,
    },
    unit: {
      type:    String,
      trim:    true,
      default: '',
    },
  },
  { _id: false } // Don't create a separate _id for each ingredient
);

/**
 * Main Recipe schema
 */
const recipeSchema = new mongoose.Schema(
  {
    // ── Basic Info ──────────────────────────────────────
    title: {
      type:      String,
      required:  [true, 'Recipe title is required'],
      trim:      true,
      maxlength: [100, 'Title cannot exceed 100 characters'],
    },

    description: {
      type:      String,
      required:  [true, 'Recipe description is required'],
      trim:      true,
      maxlength: [500, 'Description cannot exceed 500 characters'],
    },

    category: {
      type:    String,
      trim:    true,
      enum: {
        values:  ['Breakfast', 'Lunch', 'Dinner', 'Snack', 'Dessert', 'Beverage', 'Other'],
        message: '{VALUE} is not a valid category',
      },
      default: 'Other',
    },

    cuisine: {
      type:    String,
      trim:    true,
      default: 'International',
    },

    difficulty: {
      type:    String,
      enum: {
        values:  ['Easy', 'Medium', 'Hard'],
        message: '{VALUE} is not a valid difficulty level',
      },
      default: 'Easy',
    },

    // ── Time ────────────────────────────────────────────
    prepTime: {
      type:    Number, // in minutes
      min:     [0, 'Prep time cannot be negative'],
      default: 0,
    },

    cookTime: {
      type:    Number, // in minutes
      min:     [0, 'Cook time cannot be negative'],
      default: 0,
    },

    servings: {
      type:    Number,
      min:     [1, 'Servings must be at least 1'],
      default: 1,
    },

    // ── Content ─────────────────────────────────────────
    ingredients: {
      type:     [ingredientSchema],
      validate: {
        validator: (arr) => arr.length >= 1,
        message:   'At least one ingredient is required',
      },
    },

    instructions: {
      type:     [String],
      validate: {
        validator: (arr) => arr.length >= 1,
        message:   'At least one instruction step is required',
      },
    },

    // ── Optional extras ─────────────────────────────────
    imageUrl: {
      type:    String,
      trim:    true,
      default: '',
    },

    tags: {
      type:    [String],
      default: [],
    },

    author: {
      type:    String,
      trim:    true,
      default: 'Anonymous',
    },

    isVegetarian: {
      type:    Boolean,
      default: false,
    },

    isVegan: {
      type:    Boolean,
      default: false,
    },

    isGlutenFree: {
      type:    Boolean,
      default: false,
    },

    calories: {
      type: Number,
      min:  [0, 'Calories cannot be negative'],
    },
  },
  {
    // Automatically add createdAt and updatedAt timestamps
    timestamps: true,
    // Clean up output — remove __v version key
    versionKey: false,
  }
);

// ── Virtual: totalTime ──────────────────────────────────
// A computed field: prepTime + cookTime (not stored in DB)
recipeSchema.virtual('totalTime').get(function () {
  return this.prepTime + this.cookTime;
});

// Include virtuals when converting to JSON (for API responses)
recipeSchema.set('toJSON', { virtuals: true });

// ── Index for faster searches by title ──────────────────
recipeSchema.index({ title: 'text', tags: 'text' });

module.exports = mongoose.model('Recipe', recipeSchema);
