import { Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { taskService } from "../services/task.service";
import { AuthedRequest } from "../middleware/auth";

export const taskController = {
  list: asyncHandler(async (req: AuthedRequest, res: Response) => {
    const data = await taskService.list({
      workspaceId: req.params.workspaceId,
      status: req.query.status as string | undefined,
      priority: req.query.priority as string | undefined,
      assigneeId: req.query.assigneeId as string | undefined,
      q: req.query.q as string | undefined,
      page: Number(req.query.page ?? 1),
      limit: Math.min(Number(req.query.limit ?? 20), 100),
    });
    res.json(data);
  }),

  create: asyncHandler(async (req: AuthedRequest, res: Response) => {
    const task = await taskService.create(req.params.workspaceId, req.user!.id, req.body);
    res.status(201).json(task);
  }),

  update: asyncHandler(async (req: AuthedRequest, res: Response) => {
    const task = await taskService.update(req.params.id, req.user!.id, req.body);
    res.json(task);
  }),

  remove: asyncHandler(async (req: AuthedRequest, res: Response) => {
    await taskService.remove(req.params.id, req.user!.id);
    res.status(204).end();
  }),
};
