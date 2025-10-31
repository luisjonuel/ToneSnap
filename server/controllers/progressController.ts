import type { Request, Response } from "express";
import { storage } from "../storage";
import { insertUserProgressSchema } from "@shared/schema";
import { NotFoundError, DatabaseError, ValidationError } from "../utils/errors";
import { logger } from "../utils/logger";
import { updateStreak, updateXP, updateModuleCompletion } from "../streakService";

export class ProgressController {
  async getUserProgress(req: Request, res: Response): Promise<void> {
    try {
      const { userId } = req.params;
      const progress = await storage.getUserProgress(userId);

      res.json({
        success: true,
        data: progress,
      });
    } catch (error) {
      logger.error("Failed to fetch user progress", { error, userId: req.params.userId });
      throw new DatabaseError("Failed to fetch user progress");
    }
  }

  async getModuleProgress(req: Request, res: Response): Promise<void> {
    try {
      const { userId, moduleId } = req.params;
      const progress = await storage.getUserModuleProgress(userId, moduleId);

      res.json({
        success: true,
        data: progress,
      });
    } catch (error) {
      logger.error("Failed to fetch module progress", {
        error,
        userId: req.params.userId,
        moduleId: req.params.moduleId,
      });
      throw new DatabaseError("Failed to fetch module progress");
    }
  }

  async updateProgress(req: Request, res: Response): Promise<void> {
    try {
      const { userId } = req.params;
      const validated = insertUserProgressSchema.parse({
        ...req.body,
        userId,
      });

      logger.debug("Saving progress", {
        userId,
        lessonId: validated.lessonId,
        completed: validated.completed,
      });

      const progress = await storage.updateProgress(validated);

      // Update streaks, XP, and module completion if lesson is completed
      if (validated.completed) {
        await Promise.all([
          updateStreak(userId),
          updateXP(userId, validated.score || 0),
        ]);

        const allProgress = await storage.getUserModuleProgress(userId, validated.moduleId);
        await updateModuleCompletion(userId, validated.moduleId, validated.score || 0);

        logger.debug("Progress tracking updated", {
          userId,
          moduleId: validated.moduleId,
          completedLessons: allProgress.filter((p) => p.completed).length,
          totalLessons: allProgress.length,
        });
      }

      res.json({
        success: true,
        data: progress,
      });
    } catch (error) {
      if (error instanceof ValidationError) {
        throw error;
      }
      logger.error("Failed to update progress", { error, userId: req.params.userId });
      throw new DatabaseError("Failed to update progress");
    }
  }
}

export const progressController = new ProgressController();
