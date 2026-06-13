import { Schema, model, Types } from "mongoose";

export const TASK_STATUS = ["OPEN", "IN_PROGRESS", "REVIEW", "DONE"] as const;
export const TASK_PRIORITY = ["LOW", "MEDIUM", "HIGH", "URGENT"] as const;

const taskSchema = new Schema(
  {
    workspaceId: { type: Types.ObjectId, ref: "Workspace", required: true, index: true },
    title: { type: String, required: true, trim: true },
    description: String,
    status: { type: String, enum: TASK_STATUS, default: "OPEN", index: true },
    priority: { type: String, enum: TASK_PRIORITY, default: "MEDIUM", index: true },
    assigneeId: { type: Types.ObjectId, ref: "User", index: true },
    createdById: { type: Types.ObjectId, ref: "User", required: true },
    dueDate: Date,
    tags: [String],
  },
  { timestamps: true },
);
taskSchema.index({ title: "text", description: "text" });

export const Task = model("Task", taskSchema);
