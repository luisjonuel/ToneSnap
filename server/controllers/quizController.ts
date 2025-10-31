import type { Request, Response } from "express";
import { z } from "zod";
import { storage } from "../storage";
import { NotFoundError, ValidationError, DatabaseError } from "../utils/errors";
import { logger } from "../utils/logger";

const validateQuizSchema = z.object({
  lessonId: z.string().min(1, "Lesson ID is required"),
  questionIndex: z.number().int().min(0, "Question index must be non-negative"),
  answer: z.number().int().min(0, "Answer must be non-negative"),
});

export class QuizController {
  async validateAnswer(req: Request, res: Response): Promise<void> {
    try {
      const validated = validateQuizSchema.parse(req.body);
      const { lessonId, questionIndex, answer } = validated;

      const lesson = await storage.getLesson(lessonId);

      if (!lesson) {
        throw new NotFoundError("Lesson");
      }

      if (lesson.type !== "quiz") {
        throw new ValidationError("Lesson is not a quiz");
      }

      const quizData = lesson.data as any;

      if (!quizData?.questions || !Array.isArray(quizData.questions)) {
        logger.error("Invalid quiz data structure", { lessonId, quizData });
        throw new ValidationError("Invalid quiz data");
      }

      const question = quizData.questions[questionIndex];

      if (!question) {
        throw new ValidationError("Question not found");
      }

      const isCorrect = answer === question.correctAnswer;
      const score = isCorrect ? 100 : 0;

      logger.debug("Quiz answer validated", {
        lessonId,
        questionIndex,
        isCorrect,
      });

      res.json({
        success: true,
        data: {
          correct: isCorrect,
          score,
          message: isCorrect ? "Correct!" : "Incorrect, try again!",
        },
      });
    } catch (error) {
      if (error instanceof NotFoundError || error instanceof ValidationError) {
        throw error;
      }
      logger.error("Failed to validate quiz answer", { error, body: req.body });
      throw new DatabaseError("Failed to validate quiz answer");
    }
  }
}

export const quizController = new QuizController();
