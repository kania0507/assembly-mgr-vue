import { Router } from "express"
import { getDashboardStats } from "../controllers/dashboard.controller.js"
import { authenticateToken } from "../middleware/authMiddleware.js"

const router = Router()

router.get("/", authenticateToken, getDashboardStats)

export default router