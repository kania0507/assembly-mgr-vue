import { Router } from "express";
import { register, login, me, refresh, logout } from "../controllers/auth.controller.js";
import rateLimit from "express-rate-limit";
import { authenticateToken } from "../middleware/authMiddleware.js";

const router = Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
});

// PUBLIC
router.post("/register", register);
router.post("/login", loginLimiter, login);
router.post("/refresh", refresh);
router.post('/logout', logout)

// AUTH USER
router.get("/me", authenticateToken, me);



export default router;