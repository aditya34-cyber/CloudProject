import { Router } from "express";
import { authRouter } from "./auth.routes";
import { taskRouter } from "./task.routes";

export const router = Router();
router.use("/auth", authRouter);
router.use("/workspaces/:workspaceId/tasks", taskRouter);
