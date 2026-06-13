/**
 * Centralized error middleware.
 * Recognizes ApiError, Zod errors, Mongoose errors, and unknown errors.
 */
import { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import { logger } from "../config/logger";
import { ApiError } from "../utils/ApiError";

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  if (err instanceof ApiError) {
    return res.status(err.status).json({ error: err.message, code: err.code });
  }
  if (err instanceof ZodError) {
    return res.status(400).json({ error: "ValidationError", issues: err.issues });
  }
  logger.error("Unhandled error", err as Error);
  return res.status(500).json({ error: "InternalServerError" });
}
