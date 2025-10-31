import { storage } from "./storage";
import type { InsertUserStats } from "@shared/schema";

export async function updateStreak(userId: string): Promise<number> {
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
    return 1;
  }

  const daysDiff = Math.floor((today.getTime() - lastActivityDay.getTime()) / (1000 * 60 * 60 * 24));

  let newStreak = stats.streak;
  
  if (daysDiff === 0) {
    newStreak = stats.streak;
  } else if (daysDiff === 1) {
    newStreak = stats.streak + 1;
  } else {
    newStreak = 1;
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
}

export async function updateXP(userId: string, xpToAdd: number): Promise<void> {
  const stats = await storage.getUserStats(userId);
  
  if (!stats) {
    await storage.updateUserStats({
      userId,
      streak: 0,
      totalXP: xpToAdd,
      modulesCompleted: 0,
      averageScore: 0,
    });
    return;
  }

  const updatedStats: InsertUserStats = {
    userId: stats.userId,
    streak: stats.streak,
    lastActivityDate: stats.lastActivityDate || undefined,
    totalXP: stats.totalXP + xpToAdd,
    modulesCompleted: stats.modulesCompleted,
    averageScore: stats.averageScore,
  };
  
  await storage.updateUserStats(updatedStats);
}

export async function updateModuleCompletion(userId: string, moduleId: string, score: number): Promise<void> {
  const stats = await storage.getUserStats(userId);
  const allLessons = await storage.getModuleLessons(moduleId);
  const progress = await storage.getUserModuleProgress(userId, moduleId);
  
  const totalLessons = allLessons.length;
  const completedLessons = progress.filter(p => p.completed).length;
  const isModuleComplete = completedLessons === totalLessons && totalLessons > 0;
  
  console.log(`[updateModuleCompletion] Module ${moduleId}:`);
  console.log(`  Total lessons: ${totalLessons}`);
  console.log(`  Progress records: ${progress.length}`);
  console.log(`  Completed lessons: ${completedLessons}`);
  console.log(`  Progress details:`, progress.map(p => ({
    lessonId: p.lessonId,
    completed: p.completed
  })));
  console.log(`  Is module complete: ${isModuleComplete}`);
  
  if (!isModuleComplete) return;

  if (!stats) {
    await storage.updateUserStats({
      userId,
      streak: 0,
      totalXP: 0,
      modulesCompleted: 1,
      averageScore: score,
    });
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
}
