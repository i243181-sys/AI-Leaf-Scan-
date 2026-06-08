import { env } from "./env.js";
import { AppError } from "../middleware/errorHandler.js";

const developmentOrigins = ["http://localhost:3000", "http://localhost:3001", "http://localhost:5173"];

export const corsOptions = {
  origin(origin, callback) {
    if (!origin) {
      callback(null, true);
      return;
    }

    const allowedOrigins = env.isProduction
      ? env.allowedOrigins
      : Array.from(new Set([...env.allowedOrigins, ...developmentOrigins]));

    if (allowedOrigins.includes(origin)) {
      callback(null, true);
      return;
    }

    callback(new AppError("CORS origin not allowed", 403));
  },
  methods: ["GET", "POST", "PATCH", "DELETE"],
  allowedHeaders: ["Content-Type", "X-Request-ID"],
  exposedHeaders: ["X-Request-ID", "Retry-After"],
};
