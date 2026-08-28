import Blog from "../models/blogModel.js";
import { FIFTY_REAL_BLOGS } from "../config/seedBlogs.js";

// @desc    Get all blog articles
// @route   GET /api/blogs
// @access  Public
export const getBlogs = async (req, res) => {
  try {
    let blogs = await Blog.find({}).sort({ createdAt: -1 });

    // Seed sample 50 blogs if DB is empty or has fewer than 50
    if (blogs.length < 50) {
      await Blog.deleteMany({});
      blogs = await Blog.insertMany(FIFTY_REAL_BLOGS);
    }

    res.json(blogs);
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to fetch blogs" });
  }
};

// @desc    Get single blog article by ID
// @route   GET /api/blogs/:id
// @access  Public
export const getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (blog) {
      res.json(blog);
    } else {
      res.status(404).json({ message: "Blog article not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to fetch blog article" });
  }
};

// @desc    Create a blog post
// @route   POST /api/blogs
// @access  Admin
export const createBlog = async (req, res) => {
  try {
    const { title, category, readTime, image, summary, content, author, tags, isFeatured } = req.body;

    if (!title || !category || !image || !summary || !content) {
      return res.status(400).json({ message: "Please provide all required blog fields" });
    }

    const blog = new Blog({
      title,
      category,
      readTime: readTime || "5 min read",
      image,
      summary,
      content,
      author: author || "Zillow Editorial Team",
      tags: Array.isArray(tags) ? tags : tags ? tags.split(",").map((t) => t.trim()) : [],
      isFeatured: Boolean(isFeatured)
    });

    const createdBlog = await blog.save();
    res.status(201).json(createdBlog);
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to create blog post" });
  }
};

// @desc    Update a blog post
// @route   PUT /api/blogs/:id
// @access  Admin
export const updateBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (blog) {
      blog.title = req.body.title || blog.title;
      blog.category = req.body.category || blog.category;
      blog.readTime = req.body.readTime || blog.readTime;
      blog.image = req.body.image || blog.image;
      blog.summary = req.body.summary || blog.summary;
      blog.content = req.body.content || blog.content;
      blog.author = req.body.author || blog.author;
      if (req.body.tags !== undefined) {
        blog.tags = Array.isArray(req.body.tags) ? req.body.tags : req.body.tags.split(",").map((t) => t.trim());
      }
      if (req.body.isFeatured !== undefined) {
        blog.isFeatured = Boolean(req.body.isFeatured);
      }

      const updatedBlog = await blog.save();
      res.json(updatedBlog);
    } else {
      res.status(404).json({ message: "Blog post not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to update blog post" });
  }
};

// @desc    Delete a blog post
// @route   DELETE /api/blogs/:id
// @access  Admin
export const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (blog) {
      await Blog.deleteOne({ _id: req.params.id });
      res.json({ message: "Blog post removed successfully" });
    } else {
      res.status(404).json({ message: "Blog post not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message || "Failed to delete blog post" });
  }
};
