import { Router } from "express";
import {
  getAllocations,
  createAllocation,
  updateAllocationSort,
  deleteAllocation,
} from "../controllers/allocation.controller.js";

import { authenticateToken } from "../middleware/authMiddleware.js";
import { authorizeRole } from "../middleware/roleMiddleware.js";

const router = Router();

// USER & ADMIN
router.get("/", authenticateToken, getAllocations);

// ADMIN ONLY
router.post("/", authenticateToken, authorizeRole("ADMIN"), createAllocation);
router.put("/:id", authenticateToken, authorizeRole("ADMIN"), updateAllocationSort);
router.delete("/:id", authenticateToken, authorizeRole("ADMIN"), deleteAllocation);

export default router;