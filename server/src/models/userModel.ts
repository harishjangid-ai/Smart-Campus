import mongoose, { Schema } from "mongoose";

export const userRoles = ["Student", "Faculty", "Staff", "Admin"] as const;
export type UserRole = (typeof userRoles)[number];

export type UserInput = {
  fullName: string;
  email: string;
  role?: UserRole;
  studentId?: string;
  department?: string;
  program?: string;
  semester?: string;
  campus?: string;
};

const userSchema = new Schema(
  {
    fullName: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    },
    role: { type: String, enum: userRoles, default: "Student" },
    studentId: { type: String, trim: true },
    department: { type: String, trim: true },
    program: { type: String, trim: true },
    semester: { type: String, trim: true },
    campus: { type: String, trim: true },
  },
  { timestamps: true },
);

export const UserModel = mongoose.model<UserInput>("User", userSchema);
