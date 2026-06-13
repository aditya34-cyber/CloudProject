import { Schema, model, Document } from "mongoose";
import { Role, ROLES } from "../types/roles";

export interface IUser extends Document {
  email: string;
  passwordHash: string;
  name: string;
  role: Role;
  emailVerified: boolean;
  verificationToken?: string;
  resetToken?: string;
  resetTokenExp?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    email: { type: String, required: true, unique: true, lowercase: true, index: true },
    passwordHash: { type: String, required: true },
    name: { type: String, required: true, trim: true },
    role: { type: String, enum: ROLES, default: "MEMBER" },
    emailVerified: { type: Boolean, default: false },
    verificationToken: String,
    resetToken: String,
    resetTokenExp: Date,
  },
  { timestamps: true },
);

export const User = model<IUser>("User", userSchema);
