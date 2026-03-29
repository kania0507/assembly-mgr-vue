import { Router } from "express";
import {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/product.controller.js";

import { authenticateToken } from "../middleware/authMiddleware.js";
import { authorizeRole } from "../middleware/roleMiddleware.js";

const router = Router();

// USER & ADMIN
router.get("/", authenticateToken, getAllProducts);
router.get("/:id", authenticateToken, getProductById);

// ADMIN ONLY
router.post("/", authenticateToken, authorizeRole("ADMIN"), createProduct);
router.put("/:id", authenticateToken, authorizeRole("ADMIN"), updateProduct);
router.delete("/:id", authenticateToken, authorizeRole("ADMIN"), deleteProduct);

export default router;