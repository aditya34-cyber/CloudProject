import { taskRepo, ListOpts } from "../repositories/task.repo";
import { ActivityLog } from "../models/ActivityLog";
import { Notification } from "../models/Notification";
import { ApiError } from "../utils/ApiError";

export const taskService = {
  list: (opts: ListOpts) => taskRepo.list(opts),

  async create(workspaceId: string, actorId: string, input: Record<string, unknown>) {
    const task = await taskRepo.create({ ...input, workspaceId, createdById: actorId });
    await ActivityLog.create({ workspaceId, actorId, action: "task.create", target: task.id });
    if (input.assigneeId && input.assigneeId !== actorId) {
      await Notification.create({
        userId: input.assigneeId,
        type: "task.assigned",
        payload: { taskId: task.id },
      });
    }
    return task;
  },

  async update(id: string, actorId: string, patch: Record<string, unknown>) {
    const task = await taskRepo.update(id, patch);
    if (!task) throw new ApiError(404, "Task not found");
    await ActivityLog.create({
      workspaceId: task.workspaceId, actorId, action: "task.update", target: task.id, meta: patch,
    });
    return task;
  },

  async remove(id: string, actorId: string) {
    const task = await taskRepo.remove(id);
    if (!task) throw new ApiError(404, "Task not found");
    await ActivityLog.create({
      workspaceId: task.workspaceId, actorId, action: "task.delete", target: id,
    });
  },
};
