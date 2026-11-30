// backend/config/db.js
// Connects to MongoDB Atlas (or any URI provided). No fallback to in‑memory DB.
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI;
    if (!mongoUri) {
      throw new Error('MONGODB_URI is not defined in .env');
    }
    console.log('Connecting to MongoDB Atlas...');
    await mongoose.connect(mongoUri, {
      // useNewUrlParser and useUnifiedTopology are true by default in recent Mongoose versions
    });
    console.log('✅ MongoDB Atlas connection established');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
