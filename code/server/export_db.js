import mongoose from "mongoose";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import connectDB from "./config/db.js";
import Property from "./models/Property.js";
import User from "./models/User.js";
import Blog from "./models/blogModel.js";
import Inquiry from "./models/Inquiry.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const exportDatabase = async () => {
  try {
    await connectDB();
    console.log("📦 Connected to MongoDB for JSON Data Export...");

    const dataDir = path.join(__dirname, "data");
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    // 1. Export Properties (100)
    const properties = await Property.find({}).lean();
    const propertiesPath = path.join(dataDir, "properties.json");
    fs.writeFileSync(propertiesPath, JSON.stringify(properties, null, 2));
    console.log(`✅ Exported ${properties.length} Properties to ${propertiesPath}`);

    // 2. Export Users (Agents + Admin + Users)
    const users = await User.find({}).select("-password").lean();
    const usersPath = path.join(dataDir, "users.json");
    fs.writeFileSync(usersPath, JSON.stringify(users, null, 2));
    console.log(`✅ Exported ${users.length} Users/Agents to ${usersPath}`);

    // 3. Export Blogs (50 In-Depth Articles)
    const blogs = await Blog.find({}).lean();
    const blogsPath = path.join(dataDir, "blogs.json");
    fs.writeFileSync(blogsPath, JSON.stringify(blogs, null, 2));
    console.log(`✅ Exported ${blogs.length} Blogs to ${blogsPath}`);

    // 4. Export Inquiries / Leads
    const inquiries = await Inquiry.find({}).lean();
    const inquiriesPath = path.join(dataDir, "inquiries.json");
    fs.writeFileSync(inquiriesPath, JSON.stringify(inquiries, null, 2));
    console.log(`✅ Exported ${inquiries.length} Inquiries to ${inquiriesPath}`);

    console.log("🎉 Database JSON Export Completed Successfully!");
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error("❌ Export Error:", err);
    process.exit(1);
  }
};

exportDatabase();
