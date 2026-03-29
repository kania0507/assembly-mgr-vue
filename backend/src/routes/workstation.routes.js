import { Router } from "express";
import {
  getAllWorkstations,
  getWorkstationById,
  createWorkstation,
  updateWorkstation,
  deleteWorkstation,
} from "../controllers/workstation.controller.js";

import { authenticateToken } from "../middleware/authMiddleware.js";
import { authorizeRole } from "../middleware/roleMiddleware.js";

const router = Router();

// USER & ADMIN
router.get("/", authenticateToken, getAllWorkstations);
router.get("/:id", authenticateToken, getWorkstationById);

// ADMIN ONLY
router.post("/", authenticateToken, authorizeRole("ADMIN"), createWorkstation);
router.put("/:id", authenticateToken, authorizeRole("ADMIN"), updateWorkstation);
router.delete("/:id", authenticateToken, authorizeRole("ADMIN"), deleteWorkstation);

export default router;