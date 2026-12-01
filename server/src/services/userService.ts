import type { CampusUser } from "../types/user.js";
import { demoUser } from "../utils/constants.js";

export function getUserById(userId: string): CampusUser | null {
  return userId === demoUser.id ? demoUser : null;
}