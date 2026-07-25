import { Router } from "express";
import * as authControllers from "../controllers/auth.controllers.js";

const authRoutes = Router();

/**
 * POST - /api/auth/register
 */
authRoutes.post("/register",authControllers.register)

/**
 * POST - /api/auth/login
 */
authRoutes.post("/login",authControllers.login)

/**
 * GET - /api/auth/get-me
 */
authRoutes.get("/get-me",authControllers.getMe)

/**
 * GET - /api/auth/refreshToken
 */
authRoutes.get("/refresh-token",authControllers.refreshToken)

/**
 * GET - /api/auth/logout
 */
authRoutes.get("/logout",authControllers.logout)

/**
 * GET - /api/auth/logout-all
 */
authRoutes.get("/logout-all",authControllers.logoutAll)

/**
 * POST - /api/auth/verify-email
 */
authRoutes.post("/verify-email",authControllers.verifyEmail)



export default authRoutes