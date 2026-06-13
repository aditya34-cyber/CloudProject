/**
 * Auth service — orchestrates user lifecycle.
 * - bcrypt for password hashing
 * - JWT access + rotating refresh
 * - email verification & password reset tokens
 */
import bcrypt from "bcrypt";
import crypto from "crypto";
import { userRepo } from "../repositories/user.repo";
import { ApiError } from "../utils/ApiError";
import { signAccess, signRefresh, verifyRefresh } from "../utils/tokens";
import { RefreshToken } from "../models/RefreshToken";
import { Role } from "../types/roles";

const BCRYPT_ROUNDS = 12;
const hashToken = (t: string) => crypto.createHash("sha256").update(t).digest("hex");

export const authService = {
  async signup(input: { name: string; email: string; password: string }) {
    const existing = await userRepo.findByEmail(input.email);
    if (existing) throw new ApiError(409, "Email already registered");

    const passwordHash = await bcrypt.hash(input.password, BCRYPT_ROUNDS);
    const verificationToken = crypto.randomBytes(32).toString("hex");

    const user = await userRepo.create({
      name: input.name,
      email: input.email,
      passwordHash,
      role: "MEMBER",
      verificationToken,
    });

    // TODO: enqueue verification email (verificationToken)
    return { id: user.id, email: user.email, name: user.name };
  },

  async login(email: string, password: string) {
    const user = await userRepo.findByEmail(email);
    if (!user) throw new ApiError(401, "Invalid credentials");

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) throw new ApiError(401, "Invalid credentials");

    const payload = { sub: user.id, role: user.role as Role, email: user.email };
    const accessToken = signAccess(payload);
    const refreshToken = signRefresh(payload);

    await RefreshToken.create({
      userId: user.id,
      tokenHash: hashToken(refreshToken),
      expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7),
    });

    return { accessToken, refreshToken, user: { id: user.id, email: user.email, name: user.name, role: user.role } };
  },

  async refresh(token: string) {
    const decoded = verifyRefresh(token);
    const record = await RefreshToken.findOne({ tokenHash: hashToken(token) });
    if (!record || record.revokedAt) throw new ApiError(401, "Refresh token revoked");

    // Rotate
    record.revokedAt = new Date();
    await record.save();

    const payload = { sub: decoded.sub, role: decoded.role, email: decoded.email };
    const accessToken = signAccess(payload);
    const refreshToken = signRefresh(payload);
    await RefreshToken.create({
      userId: decoded.sub,
      tokenHash: hashToken(refreshToken),
      expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7),
    });

    return { accessToken, refreshToken };
  },

  async logout(token: string | undefined) {
    if (!token) return;
    await RefreshToken.updateOne(
      { tokenHash: hashToken(token) },
      { revokedAt: new Date() },
    );
  },

  async forgotPassword(email: string) {
    const user = await userRepo.findByEmail(email);
    if (!user) return; // do not leak existence
    const resetToken = crypto.randomBytes(32).toString("hex");
    await userRepo.update(user.id, {
      resetToken: hashToken(resetToken),
      resetTokenExp: new Date(Date.now() + 1000 * 60 * 30),
    });
    // TODO: enqueue reset email with resetToken
  },

  async resetPassword(token: string, password: string) {
    const hash = hashToken(token);
    const user = await (await import("../models/User")).User.findOne({
      resetToken: hash,
      resetTokenExp: { $gt: new Date() },
    });
    if (!user) throw new ApiError(400, "Invalid or expired token");
    user.passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);
    user.resetToken = undefined;
    user.resetTokenExp = undefined;
    await user.save();
  },
};
