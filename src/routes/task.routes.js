import express from "express";
import {
  createTask,
  getTasksByProject,
  updateTaskStatus,
  deleteTask
} from "../controllers/task.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";
import validate from "../middleware/validate.middleware.js";
import { taskValidator } from "../validators/task.validator.js";

const router = express.Router();

// Create task (protected + validated)
router.post(
  "/projects/:projectId/tasks",
  authMiddleware,
  taskValidator,
  validate,
  createTask
);

// Get tasks of a project (with pagination & filters)
router.get(
  "/projects/:projectId/tasks",
  authMiddleware,
  getTasksByProject
);

// Update task status
router.patch(
  "/tasks/:taskId/status",
  authMiddleware,
  updateTaskStatus
);

// Delete task (soft delete)
router.delete(
  "/tasks/:taskId",
  authMiddleware,
  deleteTask
);

export default router;
