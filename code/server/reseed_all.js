import mongoose from "mongoose";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import { seedDefaultAdmin } from "./config/seedAdmin.js";
import { seedRealisticAgents } from "./config/seedAgents.js";
import { seedSampleProperties } from "./config/seedProperties.js";
import { seedFiftyBlogs } from "./config/seedBlogs.js";

dotenv.config();

const runFullReseed = async () => {
  try {
    await connectDB();
    console.log("🌱 Starting Master System Reseed...");

    // 1. Seed Admin User
    await seedDefaultAdmin();

    // 2. Seed Realistic Premier Agents
    await seedRealisticAgents();

    // 3. Seed 100 Realistic Properties
    await seedSampleProperties();

    // 4. Seed 50 Real Estate Blogs
    await seedFiftyBlogs();

    console.log("🎉 Master System Reseed Completed Successfully!");
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error("❌ Master Reseed Error:", err);
    process.exit(1);
  }
};

runFullReseed();
