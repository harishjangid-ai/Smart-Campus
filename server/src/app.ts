import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import { errorMiddleware } from "./middlewares/errorMiddleware.js";
import userRoutes from "./routes/userRoutes.js";
import { API_PREFIX } from "./utils/constants.js";

const app = express();
const allowedOrigin = process.env.CORS_ORIGIN ?? "http://localhost:3000";

app.use((req, res, next) => {
  const origin = req.get("origin");

  if (origin === allowedOrigin) {
    res.setHeader("Access-Control-Allow-Origin", allowedOrigin);
    res.setHeader(
      "Access-Control-Allow-Methods",
      "GET, POST, PUT, DELETE, OPTIONS",
    );
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    res.setHeader("Vary", "Origin");
  }

  if (req.method === "OPTIONS") {
    res.sendStatus(origin && origin !== allowedOrigin ? 403 : 204);
    return;
  }

  next();
});

app.use(express.json());

app.get(`${API_PREFIX}/health`, (_req, res) => {
  res.json({
    status: "ok",
    service: "smart-campus-api",
    database: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
  });
});

app.use(`${API_PREFIX}/users`, userRoutes);

app.use((_req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.use(errorMiddleware);

export default app;