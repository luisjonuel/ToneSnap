import type { Express } from "express";
import { createServer, type Server } from "http";
import { moduleRoutes } from "./moduleRoutes";
import { lessonRoutes } from "./lessonRoutes";
import { progressRoutes } from "./progressRoutes";
import { statsRoutes } from "./statsRoutes";
import { quizRoutes } from "./quizRoutes";
import { contentRoutes } from "./contentRoutes";
import { ensureAllModulesHaveContent } from "../contentService";
import { logger } from "../utils/logger";

export function registerRoutes(app: Express): Server {
  // Mount API routes
  app.use("/api/modules", moduleRoutes);
  app.use("/api/lessons", lessonRoutes);
  app.use("/api/users", progressRoutes);
  app.use("/api/users", statsRoutes);
  app.use("/api/quiz", quizRoutes);
  app.use("/api/modules", contentRoutes);

  // Initialize content on startup
  ensureAllModulesHaveContent().catch((error) => {
    logger.error("Failed to ensure modules have content", { error });
  });

  const httpServer = createServer(app);
  return httpServer;
}
