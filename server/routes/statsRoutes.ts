import { Router } from "express";
import { statsController } from "../controllers/statsController";
import { asyncHandler } from "../middleware/errorHandler";
import { validate, commonSchemas } from "../middleware/validator";

const router = Router();

/**
 * GET /api/users/:userId/stats
 * Get user statistics
 */
router.get(
  "/:userId/stats",
  validate({ params: commonSchemas.userId }),
  asyncHandler(statsController.getUserStats.bind(statsController))
);

/**
 * PUT /api/users/:userId/stats
 * Update user statistics
 */
router.put(
  "/:userId/stats",
  validate({ params: commonSchemas.userId }),
  asyncHandler(statsController.updateUserStats.bind(statsController))
);

export { router as statsRoutes };
