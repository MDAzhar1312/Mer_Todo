import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"], // Custom error message
      trim: true, // Removes extra spaces
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true, // Always store in lowercase
      match: [/^\S+@\S+\.\S+$/, "Please enter a valid email"], // Basic email regex
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [6, "Password must be at least 6 characters"], // Password rule
    },
  },
  { timestamps: true }
);

// Prevent model overwrite on hot-reload (for dev environments)
const User = mongoose.models.User || mongoose.model("User", userSchema);

export default User;
