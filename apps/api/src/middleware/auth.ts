/**
 * Auth middleware: verifies access token, attaches `req.user`.
 * `requireRole` enforces RBAC.
 */
import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env";
import { ApiError } from "../utils/ApiError";
import { Role } from "../types/roles";

export interface AuthedRequest extends Request {
  user?: { id: string; role: Role; email: string };
}

export function requireAuth(req: AuthedRequest, _res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) throw new ApiError(401, "Missing token");
  try {
    const payload = jwt.verify(header.slice(7), env.JWT_ACCESS_SECRET) as {
      sub: string; role: Role; email: string;
    };
    req.user = { id: payload.sub, role: payload.role, email: payload.email };
    next();
  } catch {
    throw new ApiError(401, "Invalid or expired token");
  }
}

export const requireRole = (...allowed: Role[]) =>
  (req: AuthedRequest, _res: Response, next: NextFunction) => {
    if (!req.user) throw new ApiError(401, "Unauthorized");
    if (!allowed.includes(req.user.role)) throw new ApiError(403, "Forbidden");
    next();
  };

export const validate =
  (schema: import("zod").ZodSchema) =>
  (req: Request, _res: Response, next: NextFunction) => {
    req.body = schema.parse(req.body);
    next();
  };
