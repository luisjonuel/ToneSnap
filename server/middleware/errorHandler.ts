import type { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";
import { AppError, ValidationError, InternalServerError } from "../utils/errors";
import { logger } from "../utils/logger";
import { config } from "../config";

export function errorHandler(
  err: Error | AppError,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  // Handle Zod validation errors
  if (err instanceof ZodError) {
    const validationError = new ValidationError(
      "Validation failed",
      err.errors.map((e) => ({
        field: e.path.join("."),
        message: e.message,
      }))
    );

    logger.warn("Validation error", {
      path: req.path,
      method: req.method,
      errors: validationError.details,
    });

    res.status(validationError.statusCode).json({
      success: false,
      error: validationError.message,
      details: validationError.details,
    });
    return;
  }

  // Handle operational errors
  if (err instanceof AppError && err.isOperational) {
    logger.warn("Operational error", {
      path: req.path,
      method: req.method,
      statusCode: err.statusCode,
      message: err.message,
      details: err.details,
    });

    res.status(err.statusCode).json({
      success: false,
      error: err.message,
      ...(err.details && { details: err.details }),
    });
    return;
  }

  // Handle programming and unknown errors
  logger.error("Unhandled error", {
    path: req.path,
    method: req.method,
    error: err.message,
    stack: err.stack,
  });

  const isDevelopment = config.isDevelopment();
  const internalError = new InternalServerError();

  res.status(internalError.statusCode).json({
    success: false,
    error: internalError.message,
    ...(isDevelopment && { details: err.message, stack: err.stack }),
  });
}

export function notFoundHandler(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  res.status(404).json({
    success: false,
    error: "Route not found",
    path: req.path,
  });
}

export function asyncHandler(
  fn: (req: Request, res: Response, next: NextFunction) => Promise<any>
) {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}
