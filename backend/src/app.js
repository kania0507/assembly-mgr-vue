import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

import authRoutes from "./routes/auth.routes.js";
import healthRoutes from "./routes/health.routes.js";
import { authenticateToken } from "./middleware/authMiddleware.js";
import { errorHandler } from "./middleware/error.middleware.js";

import productRoutes from "./routes/product.routes.js";
import workstationRoutes from "./routes/workstation.routes.js";
import assemblyLineRoutes from "./routes/assemblyLine.routes.js";
import allocationRoutes from "./routes/allocation.routes.js";

const app = express();

// Security middleware
app.use(helmet());

app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 1000,
    standardHeaders: true,
    legacyHeaders: false,
    skip: (req) => req.method === 'OPTIONS'
  })
);

app.use(
  cors({
    origin: true, // "http://localhost:4200",
    credentials: true,
  })
);

// JSON parser
app.use(express.json());

// Routes
app.use("/api/health", healthRoutes);
app.use("/api/auth", authRoutes);

app.get("/api/protected", authenticateToken, (req, res) => {
  res.json({
    message: "Access granted",
    user: req.user,
  });
});

app.use("/api/products", productRoutes);
app.use("/api/workstations", workstationRoutes);
app.use("/api/assembly-lines", assemblyLineRoutes);
app.use("/api/allocations", allocationRoutes);

// Error handler
app.use(errorHandler);

export default app;