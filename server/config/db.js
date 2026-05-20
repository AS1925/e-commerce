const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    if (!process.env.MONGO_URI) {
      console.warn("MONGO_URI is not set. Using local in-memory demo data.");
      return false;
    }

    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected ✅");
    return true;
  } catch (error) {
    console.error("DB Error:", error.message);
    console.warn("Continuing with local in-memory demo data.");
    return false;
  }
};

module.exports = connectDB;
