import { Router } from "express";
import { z } from "zod";
import { progressController } from "../controllers/progressController";
import { asyncHandler } from "../middleware/errorHandler";
import { validate, commonSchemas } from "../middleware/validator";

const router = Router();

const moduleProgressParams = z.object({
  userId: z.string().min(1, "User ID is required"),
  moduleId: z.string().min(1, "Module ID is required"),
});

/**
 * GET /api/users/:userId/progress
 * Get all progress for a user
 */
router.get(
  "/:userId/progress",
  validate({ params: commonSchemas.userId }),
  asyncHandler(progressController.getUserProgress.bind(progressController))
);

/**
 * GET /api/users/:userId/modules/:moduleId/progress
 * Get progress for a specific module
 */
router.get(
  "/:userId/modules/:moduleId/progress",
  validate({ params: moduleProgressParams }),
  asyncHandler(progressController.getModuleProgress.bind(progressController))
);

/**
 * POST /api/users/:userId/progress
 * Update user progress for a lesson
 */
router.post(
  "/:userId/progress",
  validate({ params: commonSchemas.userId }),
  asyncHandler(progressController.updateProgress.bind(progressController))
);

export { router as progressRoutes };
