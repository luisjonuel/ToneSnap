import type { Request, Response } from "express";
import { storage } from "../storage";
import { insertUserStatsSchema } from "@shared/schema";
import { NotFoundError, DatabaseError, ValidationError } from "../utils/errors";
import { logger } from "../utils/logger";

export class StatsController {
  async getUserStats(req: Request, res: Response): Promise<void> {
    try {
      const { userId } = req.params;
      const stats = await storage.getUserStats(userId);

      if (!stats) {
        throw new NotFoundError("User stats");
      }

      res.json({
        success: true,
        data: stats,
      });
    } catch (error) {
      if (error instanceof NotFoundError) {
        throw error;
      }
      logger.error("Failed to fetch user stats", { error, userId: req.params.userId });
      throw new DatabaseError("Failed to fetch user stats");
    }
  }

  async updateUserStats(req: Request, res: Response): Promise<void> {
    try {
      const { userId } = req.params;
      const validated = insertUserStatsSchema.parse({
        ...req.body,
        userId,
      });

      const stats = await storage.updateUserStats(validated);

      res.json({
        success: true,
        data: stats,
      });
    } catch (error) {
      if (error instanceof ValidationError) {
        throw error;
      }
      logger.error("Failed to update user stats", { error, userId: req.params.userId });
      throw new DatabaseError("Failed to update user stats");
    }
  }
}

export const statsController = new StatsController();
