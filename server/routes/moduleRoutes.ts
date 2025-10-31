import { Router } from "express";
import { moduleController } from "../controllers/moduleController";
import { asyncHandler } from "../middleware/errorHandler";
import { validate, commonSchemas } from "../middleware/validator";

const router = Router();

/**
 * GET /api/modules
 * Get all learning modules
 */
router.get("/", asyncHandler(moduleController.getAllModules.bind(moduleController)));

/**
 * GET /api/modules/:id
 * Get a specific module by ID
 */
router.get(
  "/:id",
  validate({ params: commonSchemas.id }),
  asyncHandler(moduleController.getModuleById.bind(moduleController))
);

/**
 * GET /api/modules/:id/lessons
 * Get all lessons for a specific module
 */
router.get(
  "/:id/lessons",
  validate({ params: commonSchemas.id }),
  asyncHandler(moduleController.getModuleLessons.bind(moduleController))
);

export { router as moduleRoutes };
