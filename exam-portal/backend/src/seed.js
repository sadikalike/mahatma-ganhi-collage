// 1. DNS ಫಿಕ್ಸ್ (querySrv ECONNREFUSED ಎರರ್ ಸರಿಪಡಿಸಲು)
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const connectDB = require("./config/db");
const User = require("./models/User");

const seedAdmin = async () => {
  try {
    await connectDB();

    const adminEmail = process.env.ADMIN_EMAIL || "admin@example.com";
    const adminPassword = process.env.ADMIN_PASSWORD || "Admin@12345";
    const adminName = process.env.ADMIN_NAME || "Admin";

    // ಹಿಂದೆ ಇದ್ದ ಅಡ್ಮಿನ್ ಇದ್ರೆ ಡಿಲೀಟ್ ಮಾಡುವುದು
    await User.deleteMany({ role: "admin" });

    // ಪಾಸ್ವರ್ಡ್ ಹ್ಯಾಶ್ ಮಾಡುವುದು
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(adminPassword, salt);

    // ಹೊಸ ಅಡ್ಮಿನ್ ಕ್ರಿಯೇಟ್ ಮಾಡುವುದು
    await User.create({
      name: adminName,
      username: adminEmail, 
      password: hashedPassword,
      role: "admin",
    });

    console.log("✅ Admin created successfully!");
    console.log(`👉 Username: ${adminEmail}`);
    console.log(`👉 Password: ${adminPassword}`);
    process.exit(0);
  } catch (error) {
    console.error("❌ Seed Error:", error);
    process.exit(1);
  }
};

seedAdmin();