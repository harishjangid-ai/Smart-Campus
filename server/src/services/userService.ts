import type { CampusUser } from "../types/user.js";
import { UserModel, type UserInput } from "../models/userModel.js";
import { demoUser } from "../utils/constants.js";

export function getDemoUser(): CampusUser {
  return demoUser;
}

export function listUsers() {
  return UserModel.find().sort({ createdAt: -1 });
}

export function getUserById(userId: string) {
  return UserModel.findById(userId);
}

export function createUser(input: UserInput) {
  return UserModel.create(input);
}

export function updateUserById(userId: string, input: Partial<UserInput>) {
  return UserModel.findByIdAndUpdate(userId, input, {
    new: true,
    runValidators: true,
  });
}

export function deleteUserById(userId: string) {
  return UserModel.findByIdAndDelete(userId);
}