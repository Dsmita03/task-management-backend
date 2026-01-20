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

router.post("/", authMiddleware, createProject);
router.get("/", authMiddleware, getMyProjects);
router.delete("/:id", authMiddleware, deleteProject);
router.post("/", authMiddleware, projectValidator, validate, createProject);


export default router;
