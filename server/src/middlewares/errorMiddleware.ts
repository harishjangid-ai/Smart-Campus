import type { ErrorRequestHandler } from "express";
import mongoose from "mongoose";

export const errorMiddleware: ErrorRequestHandler = (
  error,
  _req,
  res,
  _next,
) => {
  if (error instanceof mongoose.Error.ValidationError) {
    res.status(400).json({
      error: "Validation failed",
      details: Object.values(error.errors).map((fieldError) => fieldError.message),
    });
    return;
  }

  if (error instanceof mongoose.Error.CastError) {
    res.status(400).json({ error: "Invalid ID format" });
    return;
  }

  if (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === 11000
  ) {
    res.status(409).json({ error: "A user with that unique value already exists" });
    return;
  }

  console.error(error);
  res.status(500).json({ error: "Internal server error" });
};