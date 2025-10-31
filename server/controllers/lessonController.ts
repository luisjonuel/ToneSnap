import type { Request, Response } from "express";
import { storage } from "../storage";
import { NotFoundError, DatabaseError } from "../utils/errors";
import { logger } from "../utils/logger";

export class LessonController {
  async getLessonById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const lesson = await storage.getLesson(id);

      if (!lesson) {
        throw new NotFoundError("Lesson");
      }

      res.json({
        success: true,
        data: lesson,
      });
    } catch (error) {
      if (error instanceof NotFoundError) {
        throw error;
      }
      logger.error("Failed to fetch lesson", { error, lessonId: req.params.id });
      throw new DatabaseError("Failed to fetch lesson");
    }
  }
}

export const lessonController = new LessonController();
