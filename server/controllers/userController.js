import User from "../models/userModels.js";
import asyncHandler from "../utils/asyncHandler.js";
import bcrypt from "bcryptjs";
import PasswordReset from "../models/passwordResetModel.js";
import crypto from "crypto";
import jwt from "jsonwebtoken";

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

// REGISTER USER
export const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password) {
    res.status(400);
    throw new Error("Name, Email and Password are required");
  }

  const userExists = await User.findOne({ email });

  if (userExists) {
    res.status(400);
    throw new Error("User Already Exists with this Email");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    role: role || "User",
  });

  res.status(201).json({
    success: true,
    message: "User Registered Successfully",
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
    token: generateToken(user._id),
  });
});

// LOGIN USER
export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400);
    throw new Error("Email and Password are required");
  }

  const user = await User.findOne({ email });

  if (!user) {
    res.status(401);
    throw new Error("Invalid Email or Password");
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    res.status(401);
    throw new Error("Invalid Email or Password");
  }

  res.status(200).json({
    success: true,
    message: "User Login Successfully",
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
    token: generateToken(user._id),
  });
});

// FORGOT PASSWORD
export const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;

  if (!email) {
    res.status(400);
    throw new Error("Email is required");
  }

  const user = await User.findOne({ email });

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  const resetToken = crypto.randomBytes(32).toString("hex");

  const expireMinutes = Number(process.env.RESET_TOKEN_EXPIRE) || 10;

  await PasswordReset.create({
    userId: user._id,
    token: resetToken,
    expiresAt: new Date(Date.now() + expireMinutes * 60 * 1000),
  });

  res.status(200).json({
    success: true,
    message: "Password reset token generated",
    resetToken,
  });
});


export const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.findById(req.user.id);
  res.status(200).json({ 
    success: true,
    message: "Users retrieved successfully",
    users 
  });
} );

export const getUserById = asyncHandler(async (req, res) => { 
  const user = await User.findById(req.params.id).select("-password");

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  } 
  res.status(200).json({
    success: true,
    message: "User retrieved successfully",
    user
  });
});

export const updateUser = asyncHandler(async (req, res) => { 
  const { name, email, role, isActive } = req.body;

  const user = await User.findById(req.params.id);

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  user.name = name || user.name;
  user.email = email || user.email;
  user.role = role || user.role;
  if (isActive !== undefined) {
    user.isActive = isActive;
  }

  await user.save();
  res.status(200).json({
    success: true,
    message: "User updated successfully ", 
       user: {
      id: user._id,
      name: user.name,  
      email: user.email,
      role: user.role,
      isActive: user.isActive,
    },
  });
});

export const deleteUser = asyncHandler(async (req, res) => { 
  const user = await User.findById(req.params.id);  
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  } 
  await user.remove();
  res.status(200).json({
    success: true,
    message: "User deleted successfully",
  });
}); 


export const getProfile = asyncHandler(async (req, res) => {
  const user = await
    User.findById(req.user.id);
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }
  res.status(200).json({
    success: true,
    message: "User profile retrieved successfully",
    user,
  });
});
