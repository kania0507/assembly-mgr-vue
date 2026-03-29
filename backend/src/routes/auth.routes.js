import { Router } from "express";
import { register, login } from "../controllers/auth.controller.js";
import rateLimit from "express-rate-limit";

const router = Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
});

router.post("/register", register);
router.post("/login", loginLimiter, login); // brute force

router.post('/logout', (req, res) => {
  // opcjonalnie: blacklist token (bardziej zaawansowane)
  res.json({ message: 'Logged out' })
})

export default router;