const mongoose = require("mongoose");
require("dotenv").config();

async function connectDB() {
  const dbName = process.env.DB_NAME || "project_backend_test";
  const mongoURI = process.env.MONGODB_URI;

  try {
    await mongoose.connect(mongoURI, { dbName });
    console.log(`MongoDB connected (db: ${dbName})`);
  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  }
}

module.exports = connectDB;
