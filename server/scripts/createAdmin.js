
require("dotenv").config();

const connectDB = require("../config/db");
const User = require("../models/User");

const createAdmin = async () => {
  try {
    await connectDB();

    const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

    if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
      throw new Error("Admin details are missing from .env");
    }

    if (ADMIN_PASSWORD.length < 6) {
      throw new Error("Admin password must be at least 6 characters.");
    }

    const existingUser = await User.findOne({
      email: ADMIN_EMAIL.toLowerCase().trim()
    });

    if (existingUser) {
      throw new Error(
        "This email already exists. Choose a different admin email."
      );
    }

    const admin = await User.create({
      name: ADMIN_NAME,
      email: ADMIN_EMAIL.toLowerCase().trim(),
      password: ADMIN_PASSWORD,
      role: "admin"
    });

    console.log("Admin account created successfully!");
    console.log("Admin email:", admin.email);

    process.exit(0);

  } catch (error) {
    console.error("Admin creation failed:", error.message);
    process.exit(1);
  }
};

createAdmin();
