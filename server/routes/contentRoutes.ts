import { Router } from "express";
import { contentController } from "../controllers/contentController";
import { asyncHandler } from "../middleware/errorHandler";
import { validate, commonSchemas } from "../middleware/validator";

const router = Router();

/**
 * POST /api/modules/:id/generate-content
 * Generate AI content for a module
 */
router.post(
  "/:id/generate-content",
  validate({ params: commonSchemas.id }),
  asyncHandler(contentController.generateContent.bind(contentController))
);

export { router as contentRoutes };
