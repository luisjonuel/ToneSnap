import { Router } from "express";
import { quizController } from "../controllers/quizController";
import { asyncHandler } from "../middleware/errorHandler";

const router = Router();

/**
 * POST /api/quiz/validate
 * Validate a quiz answer
 */
router.post("/validate", asyncHandler(quizController.validateAnswer.bind(quizController)));

export { router as quizRoutes };
