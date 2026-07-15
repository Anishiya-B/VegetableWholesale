const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const dotenv = require("dotenv");

const Admin = require("./models/Admin");

dotenv.config();

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("✅ MongoDB Connected");

    const existingAdmin = await Admin.findOne({
      email: "admin@vegetable.com",
    });

    if (existingAdmin) {
      console.log("⚠️ Admin already exists!");
      process.exit();
    }

    const hashedPassword = await bcrypt.hash("admin123", 10);

    await Admin.create({
      name: "Bala Admin",
      email: "admin@vegetable.com",
      password: hashedPassword,
    });

    console.log("🎉 Admin Created Successfully!");
    process.exit();
  })
  .catch((err) => {
    console.log(err);
    process.exit();
  });