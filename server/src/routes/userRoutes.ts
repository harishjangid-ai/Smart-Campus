import { Router } from "express";
import {
  createUser,
  deleteUser,
  getDemoProfile,
  getUser,
  getUsers,
  updateUser,
} from "../controllers/userController.js";

const userRoutes = Router();

userRoutes.route("/").get(getUsers).post(createUser);
userRoutes.get("/demo", getDemoProfile);
userRoutes.get("/:userId", getUser);
userRoutes.route("/:userId").patch(updateUser).delete(deleteUser);

export default userRoutes;