import mongoose from "mongoose";

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Blog title is required"],
      trim: true
    },
    slug: {
      type: String,
      lowercase: true
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      default: "Buying Advice"
    },
    readTime: {
      type: String,
      default: "5 min read"
    },
    image: {
      type: String,
      required: [true, "Cover image URL is required"]
    },
    summary: {
      type: String,
      required: [true, "Blog summary is required"]
    },
    content: {
      type: String,
      required: [true, "Blog content is required"]
    },
    author: {
      type: String,
      default: "Zillow Editorial Team"
    },
    tags: [
      {
        type: String
      }
    ],
    isFeatured: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

const Blog = mongoose.models.Blog || mongoose.model("Blog", blogSchema);

export default Blog;
