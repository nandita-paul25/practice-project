import crypto from "crypto";
import User from "../models/User.js";
import jwt from "jsonwebtoken";

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || "fallback_secret", {
    expiresIn: "30d",
  });
};

// @desc    Google OAuth Sign-In / Register
// @route   POST /api/auth/google
export const googleAuth = async (req, res) => {
  try {
    const { email, name, avatar, role } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email is required for Google Sign-In" });
    }

    let user = await User.findOne({ email: email.toLowerCase().trim() });

    if (!user) {
      // Create new user account for Google sign in
      user = await User.create({
        name: name || email.split("@")[0],
        email: email.toLowerCase().trim(),
        password: crypto.randomBytes(16).toString("hex"),
        role: role || "buyer",
        avatar: avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80"
      });
    }

    return res.status(200).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone || "",
      licenseNumber: user.licenseNumber || "",
      avatar: user.avatar,
      token: generateToken(user._id),
      message: `Signed in with Google successfully as ${user.name}!`
    });
  } catch (error) {
    return res.status(500).json({ message: error.message || "Google Authentication Error" });
  }
};

export const registerUser = async (req, res) => {
  try {
    let { name, email, password, role, phone, licenseNumber } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists with this email" });
    }

    // Auto-generate License Number for Agents if not provided
    if (role === "agent" && (!licenseNumber || licenseNumber.trim() === "")) {
      const randomDigits = Math.floor(1000000 + Math.random() * 9000000);
      licenseNumber = `DRE# 0${randomDigits}`;
    }

    const user = await User.create({
      name,
      email,
      password,
      role: role || "buyer",
      phone,
      licenseNumber,
    });

    if (user) {
      return res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        licenseNumber: user.licenseNumber,
        token: generateToken(user._id),
      });
    } else {
      return res.status(400).json({ message: "Invalid user data provided" });
    }
  } catch (error) {
    return res.status(500).json({ message: error.message || "Server Error" });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email } = req.body;
    const password = req.body.password;

    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      return res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      });
    } else {
      return res.status(401).json({ message: "Invalid email or password" });
    }
  } catch (error) {
    return res.status(500).json({ message: error.message || "Server Error" });
  }
};

export const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (user) {
      return res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      });
    } else {
      return res.status(404).json({ message: "User not found" });
    }
  } catch (error) {
    return res.status(500).json({ message: error.message || "Server Error" });
  }
};

// @desc    Forgot Password - Generate Reset Token
// @route   POST /api/auth/forgot-password
export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Please provide an email address" });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });

    if (!user) {
      return res.status(404).json({ message: "There is no user registered with that email address" });
    }

    // Generate random reset token
    const resetToken = crypto.randomBytes(20).toString("hex");

    // Hash token and save to user schema
    user.resetPasswordToken = crypto
      .createHash("sha256")
      .update(resetToken)
      .digest("hex");

    // Set expire time to 15 minutes from now
    user.resetPasswordExpire = Date.now() + 15 * 60 * 1000;

    await user.save({ validateBeforeSave: false });

    // Create reset URL
    const resetUrl = `http://localhost:5173/reset-password/${resetToken}`;

    console.log(`=================================================`);
    console.log(`🔑 PASSWORD RESET LINK FOR ${user.email}:`);
    console.log(`${resetUrl}`);
    console.log(`=================================================`);

    return res.status(200).json({
      success: true,
      message: `Password reset link generated successfully!`,
      resetUrl, // Provided for instant local development testing
    });
  } catch (error) {
    return res.status(500).json({ message: error.message || "Server Error" });
  }
};

// @desc    Reset Password using Token
// @route   PUT /api/auth/reset-password/:token
export const resetPassword = async (req, res) => {
  try {
    // Get hashed token
    const resetPasswordToken = crypto
      .createHash("sha256")
      .update(req.params.token)
      .digest("hex");

    const user = await User.findOne({
      resetPasswordToken,
      resetPasswordExpire: { $gt: Date.now() },
    });

    if (!user) {
      return res.status(400).json({ message: "Invalid or expired password reset token" });
    }

    // Set new password
    user.password = req.body.password;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Password reset successful! You can now sign in with your new password.",
      token: generateToken(user._id),
    });
  } catch (error) {
    return res.status(500).json({ message: error.message || "Server Error" });
  }
};

// @desc    Get All Users (Admin Directory)
// @route   GET /api/auth/users
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}).select("-password").sort({ createdAt: -1 });
    return res.status(200).json(users);
  } catch (error) {
    return res.status(500).json({ message: error.message || "Server Error" });
  }
};

// @desc    Create User Manually by Admin
// @route   POST /api/auth/users
export const createUserByAdmin = async (req, res) => {
  try {
    let { name, email, password, role, phone, licenseNumber } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "User already exists with this email" });
    }

    if (role === "agent" && (!licenseNumber || licenseNumber.trim() === "")) {
      const randomDigits = Math.floor(1000000 + Math.random() * 9000000);
      licenseNumber = `DRE# 0${randomDigits}`;
    }

    const user = await User.create({
      name,
      email,
      password: password || "123456",
      role: role || "buyer",
      phone,
      licenseNumber,
    });

    return res.status(201).json(user);
  } catch (error) {
    return res.status(500).json({ message: error.message || "Server Error" });
  }
};

// @desc    Update User by Admin
// @route   PUT /api/auth/users/:id
export const updateUserByAdmin = async (req, res) => {
  try {
    let user = null;

    // Try finding user by ID first, or fallback to email if ID is local/custom
    if (req.params.id && req.params.id.length === 24) {
      user = await User.findById(req.params.id);
    }
    if (!user && req.body.email) {
      user = await User.findOne({ email: req.body.email.toLowerCase().trim() });
    }

    if (!user) {
      return res.status(404).json({ message: "User not found in database" });
    }

    const targetEmail = req.body.email ? req.body.email.toLowerCase().trim() : user.email;

    // Only check uniqueness if the user is changing their email to a DIFFERENT email
    if (targetEmail !== user.email) {
      const emailExists = await User.findOne({ email: targetEmail });
      if (emailExists && emailExists._id.toString() !== user._id.toString()) {
        return res.status(400).json({ message: `Email ${targetEmail} is already registered by another user.` });
      }
      user.email = targetEmail;
    }

    if (req.body.name) user.name = req.body.name;
    if (req.body.role) user.role = req.body.role;
    if (req.body.phone !== undefined) user.phone = req.body.phone;
    if (req.body.licenseNumber !== undefined) user.licenseNumber = req.body.licenseNumber;

    if (req.body.password && req.body.password.trim() !== "") {
      user.password = req.body.password;
    }

    const updatedUser = await user.save();
    return res.status(200).json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      role: updatedUser.role,
      phone: updatedUser.phone,
      licenseNumber: updatedUser.licenseNumber,
      token: generateToken(updatedUser._id)
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: "Email address is already in use by another user account." });
    }
    return res.status(500).json({ message: error.message || "Server Error" });
  }
};

// @desc    Delete User by Admin
// @route   DELETE /api/auth/users/:id
export const deleteUserByAdmin = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    await User.findByIdAndDelete(req.params.id);
    return res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: error.message || "Server Error" });
  }
};




