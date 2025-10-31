import { Router } from "express";
import { lessonController } from "../controllers/lessonController";
import { asyncHandler } from "../middleware/errorHandler";
import { validate, commonSchemas } from "../middleware/validator";

const router = Router();

/**
 * GET /api/lessons/:id
 * Get a specific lesson by ID
 */
router.get(
  "/:id",
  validate({ params: commonSchemas.id }),
  asyncHandler(lessonController.getLessonById.bind(lessonController))
);

export { router as lessonRoutes };
