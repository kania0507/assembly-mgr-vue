import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import cookieParser from "cookie-parser";
import csrf from "csurf";
import { sanitizeInput } from "./middleware/sanitize.middleware.js";

import authRoutes from "./routes/auth.routes.js";

const app = express();

app.use(helmet());

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(express.json());
app.use(cookieParser());

// CSRF (cookie-based)
const csrfProtection = csrf({
  cookie: {
    httpOnly: true,
    sameSite: "strict",
    secure: false // true na HTTPS
  }
});

// endpoint do pobrania tokena (MUSI być przed csrf)
app.get("/api/csrf", csrfProtection, (req, res) => {
  res.json({ csrfToken: req.csrfToken() });
});

// CSRF tylko dla mutacji
app.use("/api", (req, res, next) => {
  if (req.method === "GET") return next();
  return csrfProtection(req, res, next);
});

// sanitize
app.use(sanitizeInput);

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 1000,
});

app.use("/api", limiter);

// ROUTES
app.use("/api/auth", authRoutes);

export default app;