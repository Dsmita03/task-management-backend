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


router.post(
  "/projects/:projectId/tasks",
  authMiddleware,
  taskValidator,
  validate,
  createTask
);

router.post(
  "/projects/:projectId/tasks",
  authMiddleware,
  createTask
);

router.get(
  "/projects/:projectId/tasks",
  authMiddleware,
  getTasksByProject
);

router.patch(
  "/tasks/:taskId/status",
  authMiddleware,
  updateTaskStatus
);

router.delete(
  "/tasks/:taskId",
  authMiddleware,
  deleteTask
);

export default router;
