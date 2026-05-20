const mongoose = require("mongoose");
const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");
const connectDB = require("./config/db");
const Product = require("./models/Product");
const User = require("./models/User");
const products = require("./data/products");

dotenv.config();

const importData = async () => {
  try {
    await connectDB();
    await Product.deleteMany();
    await User.deleteMany();

    const adminPassword = await bcrypt.hash("Admin@123", 10);
    const userPassword = await bcrypt.hash("User@123", 10);

    await User.create([
      {
        name: "Store Admin",
        email: "admin@thiranex.com",
        password: adminPassword,
        role: "admin"
      },
      {
        name: "Regular User",
        email: "user@thiranex.com",
        password: userPassword,
        role: "user"
      }
    ]);

    await Product.insertMany(products);
    console.log("Sample data imported successfully");
    console.log("Admin login: admin@thiranex.com / Admin@123");
    console.log("User login: user@thiranex.com / User@123");
    process.exit();
  } catch (error) {
    console.error(`Error importing data: ${error}`);
    process.exit(1);
  }
};

importData();
