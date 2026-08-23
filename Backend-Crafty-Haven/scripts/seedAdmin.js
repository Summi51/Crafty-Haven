const path = require("path");
const mongoose = require("mongoose");
require("dotenv").config({ path: path.join(__dirname, "../.env") });

const { UserModel } = require("../model/userModel");

const mongoUrl = process.env.MONGO_URL || process.env.MongoDB_URL;
const ADMIN_EMAIL = "admin@craftyhaven.com";
const ADMIN_PASSWORD = "Admin@123";

const run = async () => {
  if (!mongoUrl) throw new Error("MONGO_URL or MongoDB_URL is missing in .env");
  await mongoose.connect(mongoUrl);

  const existing = await UserModel.findOne({ email: ADMIN_EMAIL });
  if (existing) {
    existing.role = "admin";
    existing.name = existing.name || "Crafty Admin";
    await existing.save();
    console.log(`Updated existing user to admin: ${ADMIN_EMAIL}`);
  } else {
    await UserModel.create({
      name: "Crafty Admin",
      email: ADMIN_EMAIL,
      password: ADMIN_PASSWORD,
      role: "admin",
    });
    console.log(`Created admin: ${ADMIN_EMAIL} / ${ADMIN_PASSWORD}`);
  }

  await mongoose.disconnect();
  console.log("Admin seed complete.");
};

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
