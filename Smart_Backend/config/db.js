const mongoose = require("mongoose");

const connectDB = async () => {
  const uri = process.env.MONGODB_URI || process.env.MONGO_URI;

  if (!uri) {
    console.error("MongoDB Error: MONGODB_URI (or MONGO_URI) is not set.");
    process.exit(1);
  }

  try {
    console.log("Connecting to MongoDB...");

    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10000,
    });

    console.log("MongoDB Connected");
  } catch (error) {
    console.error("MongoDB Error:");
    console.error(error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
