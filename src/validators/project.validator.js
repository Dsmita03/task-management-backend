import { body } from "express-validator";

export const projectValidator = [
  body("name").notEmpty().withMessage("Project name required")
];
