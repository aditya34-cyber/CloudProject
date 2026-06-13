import { Schema, model, Types } from "mongoose";

const refreshSchema = new Schema(
  {
    userId: { type: Types.ObjectId, ref: "User", required: true, index: true },
    tokenHash: { type: String, required: true, unique: true },
    expiresAt: { type: Date, required: true },
    revokedAt: Date,
  },
  { timestamps: true },
);

export const RefreshToken = model("RefreshToken", refreshSchema);
