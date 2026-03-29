import { Router } from "express";
import {
  getAllAssemblyLines,
  getAssemblyLineById,
  createAssemblyLine,
  updateAssemblyLine,
  deleteAssemblyLine,
} from "../controllers/assemblyLine.controller.js";

import { authenticateToken } from "../middleware/authMiddleware.js";
import { authorizeRole } from "../middleware/roleMiddleware.js";

const router = Router();

// USER & ADMIN
router.get("/", authenticateToken, getAllAssemblyLines);
router.get("/:id", authenticateToken, getAssemblyLineById);

// ADMIN ONLY
router.post("/", authenticateToken, authorizeRole("ADMIN"), createAssemblyLine);
router.put("/:id", authenticateToken, authorizeRole("ADMIN"), updateAssemblyLine);
router.delete("/:id", authenticateToken, authorizeRole("ADMIN"), deleteAssemblyLine);

export default router;