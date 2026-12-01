import type { RequestHandler } from "express";
import {
  createUser as saveUser,
  deleteUserById,
  getDemoUser,
  getUserById,
  listUsers,
  updateUserById,
} from "../services/userService.js";
import {
  userRoles,
  type UserInput,
  type UserRole,
} from "../models/userModel.js";

const optionalFields = [
  "studentId",
  "department",
  "program",
  "semester",
  "campus",
] as const;

function isUserRole(value: string): value is UserRole {
  return userRoles.some((role) => role === value);
}

function parseUserFields(body: unknown): Partial<UserInput> | null {
  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return null;
  }

  const values = body as Record<string, unknown>;
  const input: Partial<UserInput> = {};

  for (const field of ["fullName", "email", ...optionalFields] as const) {
    const value = values[field];
    if (value !== undefined) {
      if (
        typeof value !== "string" ||
        ((field === "fullName" || field === "email") && !value.trim())
      ) {
        return null;
      }
      input[field] = value;
    }
  }

  const role = values.role;
  if (role !== undefined) {
    if (typeof role !== "string" || !isUserRole(role)) {
      return null;
    }
    input.role = role;
  }

  if (Object.keys(input).length === 0) {
    return null;
  }

  return input;
}

export const getDemoProfile: RequestHandler = (_req, res) => {
  res.json({ user: getDemoUser() });
};

export const getUsers: RequestHandler = async (_req, res) => {
  const users = await listUsers();
  res.json({ users });
};

export const getUser: RequestHandler = async (req, res) => {
  const userId = req.params.userId;
  if (typeof userId !== "string") {
    res.status(400).json({ error: "Invalid user ID" });
    return;
  }

  const user = await getUserById(userId);

  if (!user) {
    res.status(404).json({ error: "User not found" });
    return;
  }

  res.json({ user });
};

export const createUser: RequestHandler = async (req, res) => {
  const fields = parseUserFields(req.body);
  if (!fields || !fields.fullName || !fields.email) {
    res.status(400).json({
      error: "Invalid user payload",
      details: "fullName and email are required; optional fields must be strings",
    });
    return;
  }

  const input: UserInput = {
    ...fields,
    fullName: fields.fullName,
    email: fields.email,
  };
  const user = await saveUser(input);
  res.status(201).json({ user });
};

export const updateUser: RequestHandler = async (req, res) => {
  const userId = req.params.userId;
  if (typeof userId !== "string") {
    res.status(400).json({ error: "Invalid user ID" });
    return;
  }

  const input = parseUserFields(req.body);
  if (!input) {
    res.status(400).json({
      error: "Invalid user payload",
      details: "Provide at least one valid profile field",
    });
    return;
  }

  const user = await updateUserById(userId, input);
  if (!user) {
    res.status(404).json({ error: "User not found" });
    return;
  }

  res.json({ user });
};

export const deleteUser: RequestHandler = async (req, res) => {
  const userId = req.params.userId;
  if (typeof userId !== "string") {
    res.status(400).json({ error: "Invalid user ID" });
    return;
  }

  const user = await deleteUserById(userId);
  if (!user) {
    res.status(404).json({ error: "User not found" });
    return;
  }

  res.sendStatus(204);
};