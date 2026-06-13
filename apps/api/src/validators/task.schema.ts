import { z } from "zod";
import { TASK_PRIORITY, TASK_STATUS } from "../models/Task";

export const createTaskSchema = z.object({
  title: z.string().trim().min(1).max(200),
  description: z.string().max(5000).optional(),
  status: z.enum(TASK_STATUS).optional(),
  priority: z.enum(TASK_PRIORITY).optional(),
  assigneeId: z.string().length(24).optional(),
  dueDate: z.string().datetime().optional(),
  tags: z.array(z.string().max(40)).max(10).optional(),
});

export const updateTaskSchema = createTaskSchema.partial();
