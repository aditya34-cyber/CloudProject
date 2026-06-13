import { Schema, model, Types } from "mongoose";

const workspaceSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    ownerId: { type: Types.ObjectId, ref: "User", required: true, index: true },
    description: String,
  },
  { timestamps: true },
);

export const Workspace = model("Workspace", workspaceSchema);
