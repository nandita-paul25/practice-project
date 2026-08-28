import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import { seedDefaultAdmin } from "./config/seedAdmin.js";
import { seedSampleProperties } from "./config/seedProperties.js";
import authRoutes from "./routes/authRoutes.js";
import propertyRoutes from "./routes/propertyRoutes.js";
import blogRoutes from "./routes/blogRoutes.js";
import inquiryRoutes from "./routes/inquiryRoutes.js";
import { notFound, errorHandler } from "./middleware/errorMiddleware.js";

dotenv.config();

// Connect to Database & Seed Default Admin & Properties
connectDB().then(async () => {
  await seedDefaultAdmin();
  await seedSampleProperties();
});

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.get("/api", (req, res) => {
  res.json({ message: "Real Estate API Server is running..." });
});

app.use("/api/auth", authRoutes);
app.use("/api/properties", propertyRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/inquiries", inquiryRoutes);

// Error Handling Middleware
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || "development"} mode on port ${PORT}`);
});
