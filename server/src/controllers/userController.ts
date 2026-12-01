import type { RequestHandler } from "express";
import { getUserById } from "../services/userService.js";

export const getUser: RequestHandler = (req, res) => {
  const userId = req.params.userId;
  const user = typeof userId === "string" ? getUserById(userId) : null;

  if (!user) {
    res.status(404).json({ error: "User not found" });
    return;
  }

  res.json({ user });
};