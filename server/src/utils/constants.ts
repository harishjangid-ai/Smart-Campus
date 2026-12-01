import type { CampusUser } from "../types/user.js";

export const API_PREFIX = "/api";
export const DEMO_USER_ID = "demo";

export const demoUser: CampusUser = {
  id: DEMO_USER_ID,
  fullName: "Taylor Morgan",
  email: "taylor.morgan@example.edu",
  role: "Student",
  studentId: "SC-2026-0142",
  department: "Computer Science",
  program: "BSc Computer Science",
  semester: "Semester 4",
  campus: "North Campus",
};