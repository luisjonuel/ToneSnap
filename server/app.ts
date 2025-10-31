import express, { type Express } from "express";
import { config } from "./config";
import { logger } from "./utils/logger";
import { requestLogger } from "./middleware/requestLogger";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler";
import { rateLimiter } from "./middleware/rateLimiter";

export function createApp(): Express {
  const app = express();
  const cfg = config.get();

  // Trust proxy if configured (needed for rate limiting, IP detection behind reverse proxy)
  if (cfg.trustProxy) {
    app.set("trust proxy", 1);
  }

  // Body parsing middleware
  app.use(
    express.json({
      limit: "10mb",
      verify: (req: any, _res, buf) => {
        req.rawBody = buf;
      },
    })
  );

  app.use(express.urlencoded({ extended: false, limit: "10mb" }));

  // Request logging middleware
  app.use(requestLogger);

  // Rate limiting for API routes
  app.use("/api", rateLimiter.middleware());

  // Health check endpoint
  app.get("/health", (_req, res) => {
    res.json({
      success: true,
      status: "healthy",
      timestamp: new Date().toISOString(),
      environment: cfg.nodeEnv,
    });
  });

  return app;
}

export function setupErrorHandling(app: Express): void {
  // 404 handler for undefined routes
  app.use(notFoundHandler);

  // Global error handler
  app.use(errorHandler);
}
