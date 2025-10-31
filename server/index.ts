import { createApp, setupErrorHandling } from "./app";
import { registerRoutes } from "./routes";
import { setupVite, serveStatic } from "./vite";
import { config } from "./config";
import { logger } from "./utils/logger";

declare module "http" {
  interface IncomingMessage {
    rawBody: unknown;
  }
}

async function startServer() {
  try {
    const cfg = config.get();

    // Create Express app with middleware
    const app = createApp();

    logger.info("Starting ToneSnap server", {
      environment: cfg.nodeEnv,
      port: cfg.port,
    });

    // Register API routes
    const server = registerRoutes(app);

    // Setup Vite dev server or serve static files
    if (config.isDevelopment()) {
      logger.info("Setting up Vite development server");
      await setupVite(app, server);
    } else {
      logger.info("Serving static files");
      serveStatic(app);
    }

    // Setup error handling (must be last)
    setupErrorHandling(app);

    // Start server
    server.listen(
      {
        port: cfg.port,
        host: cfg.host,
        reusePort: true,
      },
      () => {
        logger.info(`Server is running`, {
          port: cfg.port,
          host: cfg.host,
          environment: cfg.nodeEnv,
        });
      }
    );

    // Graceful shutdown
    process.on("SIGTERM", () => {
      logger.info("SIGTERM signal received: closing HTTP server");
      server.close(() => {
        logger.info("HTTP server closed");
        process.exit(0);
      });
    });

    process.on("SIGINT", () => {
      logger.info("SIGINT signal received: closing HTTP server");
      server.close(() => {
        logger.info("HTTP server closed");
        process.exit(0);
      });
    });
  } catch (error) {
    logger.error("Failed to start server", { error });
    process.exit(1);
  }
}

startServer();
