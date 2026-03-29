import "dotenv/config";
import app from "./app.js";
import dashboardRoutes from "./routes/dashboard.routes.js"

const PORT = 3000;

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not defined");
}

if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET is not defined");
}

app.use("/api/dashboard", dashboardRoutes)


app.use((err, req, res, next) => {
  console.error("ERROR:", err);

  res.status(500).json({
    error: "Internal server error"
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});