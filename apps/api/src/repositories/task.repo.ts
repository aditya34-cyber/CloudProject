import { FilterQuery } from "mongoose";
import { Task } from "../models/Task";

export interface ListOpts {
  workspaceId: string;
  status?: string;
  priority?: string;
  assigneeId?: string;
  q?: string;
  page: number;
  limit: number;
}

export const taskRepo = {
  create: (data: Record<string, unknown>) => Task.create(data),
  findById: (id: string) => Task.findById(id),
  update: (id: string, patch: Record<string, unknown>) =>
    Task.findByIdAndUpdate(id, patch, { new: true }),
  remove: (id: string) => Task.findByIdAndDelete(id),

  async list(opts: ListOpts) {
    const filter: FilterQuery<unknown> = { workspaceId: opts.workspaceId };
    if (opts.status) filter.status = opts.status;
    if (opts.priority) filter.priority = opts.priority;
    if (opts.assigneeId) filter.assigneeId = opts.assigneeId;
    if (opts.q) filter.$text = { $search: opts.q };

    const skip = (opts.page - 1) * opts.limit;
    const [items, total] = await Promise.all([
      Task.find(filter).sort({ createdAt: -1 }).skip(skip).limit(opts.limit).lean(),
      Task.countDocuments(filter),
    ]);
    return { items, total, page: opts.page, pages: Math.ceil(total / opts.limit) };
  },
};
