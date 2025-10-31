import type { Request, Response, NextFunction } from "express";
import { logger } from "../utils/logger";

export function requestLogger(req: Request, res: Response, next: NextFunction): void {
  const start = Date.now();

  // Capture JSON response for logging
  let capturedJsonResponse: Record<string, any> | undefined;
  const originalResJson = res.json;

  res.json = function (bodyJson: any) {
    capturedJsonResponse = bodyJson;
    return originalResJson.call(res, bodyJson);
  };

  // Log when response finishes
  res.on("finish", () => {
    const duration = Date.now() - start;

    // Only log API requests
    if (req.path.startsWith("/api")) {
      const meta: any = {
        ip: req.ip,
        userAgent: req.get("user-agent"),
      };

      // Add response data for non-2xx status codes
      if (res.statusCode >= 400) {
        meta.response = capturedJsonResponse;
      }

      logger.http(req.method, req.path, res.statusCode, duration, meta);
    }
  });

  next();
}
