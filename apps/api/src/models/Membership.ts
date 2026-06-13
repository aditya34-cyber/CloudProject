import { Schema, model, Types } from "mongoose";
import { ROLES } from "../types/roles";

const membershipSchema = new Schema(
  {
    userId: { type: Types.ObjectId, ref: "User", required: true, index: true },
    workspaceId: { type: Types.ObjectId, ref: "Workspace", required: true, index: true },
    role: { type: String, enum: ROLES, default: "MEMBER" },
  },
  { timestamps: true },
);
membershipSchema.index({ userId: 1, workspaceId: 1 }, { unique: true });

export const Membership = model("Membership", membershipSchema);
