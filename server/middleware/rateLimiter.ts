import type { Request, Response, NextFunction } from "express";
import { config } from "../config";
import { logger } from "../utils/logger";

interface RateLimitStore {
  [key: string]: {
    count: number;
    resetTime: number;
  };
}

class RateLimiter {
  private store: RateLimitStore = {};
  private windowMs: number;
  private maxRequests: number;

  constructor() {
    const cfg = config.get();
    this.windowMs = cfg.rateLimitWindowMs;
    this.maxRequests = cfg.rateLimitMaxRequests;

    // Cleanup expired entries every minute
    setInterval(() => this.cleanup(), 60000);
  }

  private cleanup(): void {
    const now = Date.now();
    Object.keys(this.store).forEach((key) => {
      if (this.store[key].resetTime < now) {
        delete this.store[key];
      }
    });
  }

  private getKey(req: Request): string {
    // Use IP address as the key
    return req.ip || "unknown";
  }

  middleware() {
    return (req: Request, res: Response, next: NextFunction): void => {
      const key = this.getKey(req);
      const now = Date.now();

      if (!this.store[key] || this.store[key].resetTime < now) {
        this.store[key] = {
          count: 1,
          resetTime: now + this.windowMs,
        };
        next();
        return;
      }

      this.store[key].count++;

      if (this.store[key].count > this.maxRequests) {
        const resetIn = Math.ceil((this.store[key].resetTime - now) / 1000);

        logger.warn("Rate limit exceeded", {
          ip: key,
          path: req.path,
          count: this.store[key].count,
        });

        res.status(429).json({
          success: false,
          error: "Too many requests",
          retryAfter: resetIn,
        });
        return;
      }

      next();
    };
  }
}

export const rateLimiter = new RateLimiter();
