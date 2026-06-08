import multer from "multer";
import { ZodError } from "zod";
import { errorResponse } from "../utils/responseUtils.js";

export class AppError extends Error {
  constructor(message, statusCode = 500, errors = undefined) {
    super(message);
    this.name = "AppError";
    this.statusCode = statusCode;
    this.errors = errors;
    this.isOperational = true;
  }
}

function normalizeError(error) {
  if (error instanceof AppError) {
    return error;
  }

  if (error instanceof ZodError) {
    return new AppError(
      "Validation failed",
      400,
      error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    );
  }

  if (error instanceof multer.MulterError) {
    return new AppError(error.code === "LIMIT_FILE_SIZE" ? "Uploaded file is too large" : "Invalid file upload", 400);
  }

  if (error?.code === "P2002") {
    return new AppError("Resource already exists", 409);
  }

  if (error?.code === "P2025") {
    return new AppError("Resource not found", 404);
  }

  if (error?.type === "entity.parse.failed") {
    return new AppError("Invalid JSON payload", 400);
  }

  if (error?.type === "entity.too.large") {
    return new AppError("Request body too large", 413);
  }

  if (error?.name === "JsonWebTokenError" || error?.name === "TokenExpiredError") {
    return new AppError("Invalid or expired token", 401);
  }

  return new AppError("Internal server error", 500);
}

export function notFoundHandler(req, _res, next) {
  next(new AppError(`Route ${req.method} ${req.originalUrl} not found`, 404));
}

export function errorHandler(error, req, res, _next) {
  const normalized = normalizeError(error);

  req.logError?.(normalized);

  return errorResponse(res, {
    statusCode: normalized.statusCode,
    message: normalized.message,
    errors: normalized.errors,
  });
}
