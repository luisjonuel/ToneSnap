import { storage } from "./storage";
import type { InsertUserStats } from "@shared/schema";
import { logger } from "./utils/logger";

export async function updateStreak(userId: string): Promise<number> {
  try {
    let stats = await storage.getUserStats(userId);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    if (!stats) {
      const newStats: InsertUserStats = {
        userId,
        streak: 1,
        lastActivityDate: now,
        totalXP: 0,
        modulesCompleted: 0,
        averageScore: 0,
      };
      await storage.updateUserStats(newStats);
      logger.debug("Created new user stats with streak", { userId, streak: 1 });
      return 1;
    }

    const lastActivity = stats.lastActivityDate ? new Date(stats.lastActivityDate) : null;
    const lastActivityDay = lastActivity
      ? new Date(lastActivity.getFullYear(), lastActivity.getMonth(), lastActivity.getDate())
      : null;

    if (!lastActivityDay) {
      const updatedStats: InsertUserStats = {
        ...stats,
        streak: 1,
        lastActivityDate: now,
      };
      await storage.updateUserStats(updatedStats);
      logger.debug("Reset streak for user with no activity date", { userId, streak: 1 });
      return 1;
    }

    const daysDiff = Math.floor((today.getTime() - lastActivityDay.getTime()) / (1000 * 60 * 60 * 24));
    let newStreak = stats.streak;

    if (daysDiff === 0) {
      // Same day, no change to streak
      newStreak = stats.streak;
    } else if (daysDiff === 1) {
      // Next day, increment streak
      newStreak = stats.streak + 1;
      logger.info("User streak increased", { userId, streak: newStreak });
    } else {
      // Streak broken, reset to 1
      newStreak = 1;
      logger.info("User streak broken, reset to 1", { userId, previousStreak: stats.streak });
    }

    const updatedStats: InsertUserStats = {
      userId: stats.userId,
      streak: newStreak,
      lastActivityDate: now,
      totalXP: stats.totalXP,
      modulesCompleted: stats.modulesCompleted,
      averageScore: stats.averageScore,
    };

    await storage.updateUserStats(updatedStats);
    return newStreak;
  } catch (error) {
    logger.error("Failed to update streak", { error, userId });
    throw error;
  }
}

export async function updateXP(userId: string, xpToAdd: number): Promise<void> {
  try {
    const stats = await storage.getUserStats(userId);

    if (!stats) {
      await storage.updateUserStats({
        userId,
        streak: 0,
        totalXP: xpToAdd,
        modulesCompleted: 0,
        averageScore: 0,
      });
      logger.debug("Created new user stats with XP", { userId, xp: xpToAdd });
      return;
    }

    const newTotalXP = stats.totalXP + xpToAdd;
    const updatedStats: InsertUserStats = {
      userId: stats.userId,
      streak: stats.streak,
      lastActivityDate: stats.lastActivityDate || undefined,
      totalXP: newTotalXP,
      modulesCompleted: stats.modulesCompleted,
      averageScore: stats.averageScore,
    };

    await storage.updateUserStats(updatedStats);
    logger.debug("Updated user XP", { userId, xpAdded: xpToAdd, totalXP: newTotalXP });
  } catch (error) {
    logger.error("Failed to update XP", { error, userId, xpToAdd });
    throw error;
  }
}

export async function updateModuleCompletion(
  userId: string,
  moduleId: string,
  score: number
): Promise<void> {
  try {
    const stats = await storage.getUserStats(userId);
    const allLessons = await storage.getModuleLessons(moduleId);
    const progress = await storage.getUserModuleProgress(userId, moduleId);

    const totalLessons = allLessons.length;
    const completedLessons = progress.filter((p) => p.completed).length;
    const isModuleComplete = completedLessons === totalLessons && totalLessons > 0;

    logger.debug("Checking module completion", {
      userId,
      moduleId,
      totalLessons,
      completedLessons,
      isComplete: isModuleComplete,
    });

    if (!isModuleComplete) {
      return;
    }

    if (!stats) {
      await storage.updateUserStats({
        userId,
        streak: 0,
        totalXP: 0,
        modulesCompleted: 1,
        averageScore: score,
      });
      logger.info("Module completed, created new user stats", { userId, moduleId, score });
      return;
    }

    const totalScore = stats.averageScore * stats.modulesCompleted + score;
    const newModulesCompleted = stats.modulesCompleted + 1;
    const newAverageScore = Math.round(totalScore / newModulesCompleted);

    const updatedStats: InsertUserStats = {
      userId: stats.userId,
      streak: stats.streak,
      lastActivityDate: stats.lastActivityDate || undefined,
      totalXP: stats.totalXP,
      modulesCompleted: newModulesCompleted,
      averageScore: newAverageScore,
    };

    await storage.updateUserStats(updatedStats);
    logger.info("Module completed", {
      userId,
      moduleId,
      modulesCompleted: newModulesCompleted,
      averageScore: newAverageScore,
    });
  } catch (error) {
    logger.error("Failed to update module completion", { error, userId, moduleId });
    throw error;
  }
}
