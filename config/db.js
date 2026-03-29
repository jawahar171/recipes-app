/**
 * config/db.js
 * ─────────────────────────────────────────────────────────
 * MongoDB connection using Mongoose.
 * Called once from server.js before starting the HTTP server.
 * ─────────────────────────────────────────────────────────
 */
const mongoose = require('mongoose');

/**
 * connectDB
 * Connects to MongoDB Atlas (or local MongoDB) using the
 * MONGO_URI environment variable.
 * Exits the process if the connection fails.
 */
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Failed: ${error.message}`);
    process.exit(1); // Stop the server if DB connection fails
  }
};

module.exports = connectDB;
