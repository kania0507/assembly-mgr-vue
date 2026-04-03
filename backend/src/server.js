import "dotenv/config";
import app from "./app.js";

import authRoutes from "./routes/auth.routes.js";
import workstationRoutes from "./routes/workstation.routes.js";
import assemblyLineRoutes from "./routes/assemblyLine.routes.js";
import allocationRoutes from "./routes/allocation.routes.js";
import productRoutes from "./routes/product.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";

import { authenticateToken } from "./middleware/authMiddleware.js";

const PORT = 3000;

// PUBLIC (login/register)
app.use("/api/auth", authRoutes);

// WSZYSTKO PONIŻEJ WYMAGA LOGINU
app.use("/api", authenticateToken);

// PRIVATE ROUTES
app.use("/api/workstations", workstationRoutes);
app.use("/api/assembly-lines", assemblyLineRoutes);
app.use("/api/allocations", allocationRoutes);
app.use("/api/products", productRoutes);
app.use("/api/dashboard", dashboardRoutes);

// ERROR HANDLER
app.use((err, req, res, next) => {
  console.error(err);

  if (err.name === "ZodError") {
    return res.status(400).json({
      error: "Validation error",
      details: err.errors,
    });
  }

  res.status(500).json({
    error: err.message || "Internal server error",
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});


// ERROR HANDLER
/*
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: err.message || "Internal server error" });
});
*/