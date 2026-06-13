import { Router } from "express";
import { taskController } from "../controllers/task.controller";
import { requireAuth, requireRole, validate } from "../middleware/auth";
import { createTaskSchema, updateTaskSchema } from "../validators/task.schema";

/**
 * @openapi
 * /workspaces/{workspaceId}/tasks:
 *   get:
 *     summary: List tasks (paginated, filterable, searchable)
 *     tags: [Tasks]
 *     parameters:
 *       - in: path
 *         name: workspaceId
 *         required: true
 *         schema: { type: string }
 *       - in: query
 *         name: status
 *         schema: { type: string, enum: [OPEN, IN_PROGRESS, REVIEW, DONE] }
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1 }
 *   post:
 *     summary: Create a task (MANAGER+)
 *     tags: [Tasks]
 */
export const taskRouter = Router({ mergeParams: true });

taskRouter.use(requireAuth);
taskRouter.get("/", taskController.list);
taskRouter.post("/",
  requireRole("ADMIN", "MANAGER"),
  validate(createTaskSchema),
  taskController.create,
);
taskRouter.patch("/:id",
  requireRole("ADMIN", "MANAGER", "MEMBER"),
  validate(updateTaskSchema),
  taskController.update,
);
taskRouter.delete("/:id",
  requireRole("ADMIN", "MANAGER"),
  taskController.remove,
);
