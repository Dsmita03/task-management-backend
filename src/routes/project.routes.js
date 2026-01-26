import express from "express";
import {
  createProject,
  getMyProjects,
  deleteProject
} from "../controllers/project.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";
import validate from "../middleware/validate.middleware.js";
import { projectValidator } from "../validators/project.validator.js";

const router = express.Router();

// Create project (protected + validated)
router.post(
  "/",
  authMiddleware,
  projectValidator,
  validate,
  createProject
);

// Get logged-in user's projects
router.get("/", authMiddleware, getMyProjects);

// Delete project (only owner)
router.delete("/:id", authMiddleware, deleteProject);

export default router;
