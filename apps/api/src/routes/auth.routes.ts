import { Router } from "express";
import { authController } from "../controllers/auth.controller";
import { validate } from "../middleware/auth";
import {
  signupSchema, loginSchema, forgotSchema, resetSchema,
} from "../validators/auth.schema";

/**
 * @openapi
 * /auth/signup:
 *   post:
 *     summary: Create a new account
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, email, password]
 *             properties:
 *               name: { type: string }
 *               email: { type: string, format: email }
 *               password: { type: string, minLength: 8 }
 *     responses:
 *       201: { description: Created }
 *
 * /auth/login:
 *   post:
 *     summary: Login with email + password
 *     tags: [Auth]
 *     responses:
 *       200: { description: OK }
 *
 * /auth/refresh:
 *   post:
 *     summary: Rotate the access token using refresh cookie
 *     tags: [Auth]
 *
 * /auth/logout:
 *   post:
 *     summary: Revoke refresh token and clear cookie
 *     tags: [Auth]
 */
export const authRouter = Router();
authRouter.post("/signup",  validate(signupSchema),  authController.signup);
authRouter.post("/login",   validate(loginSchema),   authController.login);
authRouter.post("/refresh",                          authController.refresh);
authRouter.post("/logout",                           authController.logout);
authRouter.post("/forgot",  validate(forgotSchema),  authController.forgot);
authRouter.post("/reset",   validate(resetSchema),   authController.reset);
