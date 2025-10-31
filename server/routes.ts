import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserProgressSchema, insertUserStatsSchema } from "@shared/schema";
import { generateModuleLessons, ensureAllModulesHaveContent } from "./contentService";
import { updateStreak, updateXP, updateModuleCompletion } from "./streakService";

export async function registerRoutes(app: Express): Promise<Server> {
  
  app.get("/api/modules", async (req, res) => {
    try {
      const modules = await storage.getAllModules();
      res.json(modules);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch modules" });
    }
  });

  app.get("/api/modules/:id", async (req, res) => {
    try {
      const module = await storage.getModule(req.params.id);
      if (!module) {
        return res.status(404).json({ error: "Module not found" });
      }
      res.json(module);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch module" });
    }
  });

  app.get("/api/modules/:id/lessons", async (req, res) => {
    try {
      const lessons = await storage.getModuleLessons(req.params.id);
      res.json(lessons);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch lessons" });
    }
  });

  app.get("/api/lessons/:id", async (req, res) => {
    try {
      const lesson = await storage.getLesson(req.params.id);
      if (!lesson) {
        return res.status(404).json({ error: "Lesson not found" });
      }
      res.json(lesson);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch lesson" });
    }
  });

  app.get("/api/users/:userId/progress", async (req, res) => {
    try {
      const progress = await storage.getUserProgress(req.params.userId);
      res.json(progress);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch user progress" });
    }
  });

  app.get("/api/users/:userId/modules/:moduleId/progress", async (req, res) => {
    try {
      const progress = await storage.getUserModuleProgress(
        req.params.userId, 
        req.params.moduleId
      );
      res.json(progress);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch module progress" });
    }
  });

  app.post("/api/users/:userId/progress", async (req, res) => {
    try {
      const validated = insertUserProgressSchema.parse({
        ...req.body,
        userId: req.params.userId
      });
      
      console.log(`[Progress POST] Saving progress for lesson ${validated.lessonId}, completed: ${validated.completed}`);
      const progress = await storage.updateProgress(validated);
      console.log(`[Progress POST] Progress saved:`, progress);
      
      if (validated.completed) {
        await updateStreak(req.params.userId);
        await updateXP(req.params.userId, validated.score || 0);
        const allProgress = await storage.getUserModuleProgress(req.params.userId, validated.moduleId);
        console.log(`[Progress POST] All progress for module:`, allProgress.map(p => ({ lessonId: p.lessonId, completed: p.completed })));
        await updateModuleCompletion(req.params.userId, validated.moduleId, validated.score || 0);
      }
      
      res.json(progress);
    } catch (error) {
      console.error("[Progress POST] Error:", error);
      res.status(400).json({ error: "Invalid progress data" });
    }
  });

  app.get("/api/users/:userId/stats", async (req, res) => {
    try {
      const stats = await storage.getUserStats(req.params.userId);
      if (!stats) {
        return res.status(404).json({ error: "User stats not found" });
      }
      res.json(stats);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch user stats" });
    }
  });

  app.put("/api/users/:userId/stats", async (req, res) => {
    try {
      const validated = insertUserStatsSchema.parse({
        ...req.body,
        userId: req.params.userId
      });
      const stats = await storage.updateUserStats(validated);
      res.json(stats);
    } catch (error) {
      res.status(400).json({ error: "Invalid stats data" });
    }
  });

  app.post("/api/quiz/validate", async (req, res) => {
    try {
      const { lessonId, questionIndex, answer } = req.body;
      
      if (!lessonId || questionIndex === undefined || answer === undefined) {
        return res.status(400).json({ error: "Missing required fields" });
      }

      const lesson = await storage.getLesson(lessonId);
      if (!lesson || lesson.type !== "quiz") {
        return res.status(404).json({ error: "Quiz lesson not found" });
      }

      const quizData = lesson.data as any;
      if (!quizData?.questions || !Array.isArray(quizData.questions)) {
        return res.status(400).json({ error: "Invalid quiz data" });
      }

      const question = quizData.questions[questionIndex];
      if (!question) {
        return res.status(400).json({ error: "Question not found" });
      }

      const isCorrect = answer === question.correctAnswer;
      const score = isCorrect ? 100 : 0;
      
      res.json({ 
        correct: isCorrect, 
        score,
        message: isCorrect ? "Correct!" : "Incorrect, try again!" 
      });
    } catch (error) {
      res.status(400).json({ error: "Invalid quiz data" });
    }
  });

  app.post("/api/modules/:id/generate-content", async (req, res) => {
    try {
      await generateModuleLessons(req.params.id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to generate content" });
    }
  });

  ensureAllModulesHaveContent().catch(console.error);

  const httpServer = createServer(app);

  return httpServer;
}
