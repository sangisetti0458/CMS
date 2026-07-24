require("dotenv").config();
const mongoose = require("mongoose");

const connectDB = require("../src/database/connectDB");
const Admin = require("../src/models/Admin");

const seedAdmin = async () => {
  try {
    await connectDB();

    const existingAdmin = await Admin.findOne({
      email: "admin@example.com",
    });

    if (existingAdmin) {
      console.log("✅ Admin already exists");
      process.exit();
    }

    await Admin.create({
      name: "Administrator",
      email: "admin@example.com",
      password: "123456",
    });

    console.log("✅ Admin created successfully");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedAdmin();