import { Request, Response } from "express";
import { authService } from "../services/auth.service";
import { asyncHandler } from "../utils/asyncHandler";
import { env } from "../config/env";

const refreshCookieOpts = {
  httpOnly: true,
  secure: env.NODE_ENV === "production",
  sameSite: env.NODE_ENV === "production" ? "strict" as const : "none" as const,
  path: "/api/v1/auth",
  maxAge: 1000 * 60 * 60 * 24 * 7,
};

export const authController = {
  signup: asyncHandler(async (req: Request, res: Response) => {
    const user = await authService.signup(req.body);
    res.status(201).json({ user });
  }),

  login: asyncHandler(async (req: Request, res: Response) => {
    const { accessToken, refreshToken, user } = await authService.login(
      req.body.email, req.body.password,
    );
    res.cookie("refresh_token", refreshToken, refreshCookieOpts);
    res.json({ accessToken, user });
  }),

  refresh: asyncHandler(async (req: Request, res: Response) => {
    const token = req.cookies?.refresh_token;
    const { accessToken, refreshToken } = await authService.refresh(token);
    res.cookie("refresh_token", refreshToken, refreshCookieOpts);
    res.json({ accessToken });
  }),

  logout: asyncHandler(async (req: Request, res: Response) => {
    await authService.logout(req.cookies?.refresh_token);
    res.clearCookie("refresh_token", { path: "/api/v1/auth" });
    res.status(204).end();
  }),

  forgot: asyncHandler(async (req: Request, res: Response) => {
    await authService.forgotPassword(req.body.email);
    res.json({ ok: true });
  }),

  reset: asyncHandler(async (req: Request, res: Response) => {
    await authService.resetPassword(req.body.token, req.body.password);
    res.json({ ok: true });
  }),
};
