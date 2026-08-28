import mongoose from "mongoose";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Property from "./models/Property.js";
import User from "./models/User.js";
import { ONE_HUNDRED_REALISTIC_PROPERTIES } from "./config/seedProperties.js";

dotenv.config();

const runReseed = async () => {
  try {
    await connectDB();
    console.log("Connected to MongoDB for 100 properties reseeding...");

    // Delete existing properties
    await Property.deleteMany({});
    console.log("Deleted old properties.");

    // Find agent user
    const agentUser = await User.findOne({ role: "agent" }) || await User.findOne({ role: "admin" });
    const agentId = agentUser ? agentUser._id : null;

    const formatted = ONE_HUNDRED_REALISTIC_PROPERTIES.map(p => ({
      ...p,
      agent: agentId
    }));

    await Property.insertMany(formatted);
    console.log(`✅ Successfully inserted ${formatted.length} realistic properties into MongoDB!`);

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error("❌ Error in reseed script:", err);
    process.exit(1);
  }
};

runReseed();
