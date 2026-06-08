import rateLimit from "express-rate-limit";
import { errorResponse } from "../utils/responseUtils.js";

function rateLimitHandler(req, res, _next, options) {
  return errorResponse(res, {
    statusCode: options.statusCode,
    message: "Too many requests. Please try again later.",
  });
}

export const generalLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 60,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  handler: rateLimitHandler,
});

export const uploadLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 5,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  handler: rateLimitHandler,
});

export const aiLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  keyGenerator: (req) => req.user?.id ?? req.ip,
  handler: rateLimitHandler,
});
