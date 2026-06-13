import { Schema, model, Types } from "mongoose";

const activitySchema = new Schema(
  {
    workspaceId: { type: Types.ObjectId, ref: "Workspace", index: true },
    actorId: { type: Types.ObjectId, ref: "User", required: true },
    action: { type: String, required: true },
    target: String,
    meta: Schema.Types.Mixed,
  },
  { timestamps: true },
);

export const ActivityLog = model("ActivityLog", activitySchema);
