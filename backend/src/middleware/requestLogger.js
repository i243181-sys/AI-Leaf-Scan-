import morgan from "morgan";
import { randomUUID } from "crypto";

const sensitivePatterns = [/password/i, /token/i, /secret/i, /cookie/i, /authorization/i];

export function requestContext(req, res, next) {
  req.id = req.get("X-Request-ID") || randomUUID();
  res.setHeader("X-Request-ID", req.id);

  req.logError = (error) => {
    const safeMessage = sensitivePatterns.some((pattern) => pattern.test(error?.message ?? ""))
      ? "Redacted sensitive error"
      : error?.message ?? "Unknown error";

    console.error(
      JSON.stringify({
        timestamp: new Date().toISOString(),
        requestId: req.id,
        route: req.originalUrl,
        method: req.method,
        userId: req.user?.id,
        ipAddress: req.ip,
        error: safeMessage,
      }),
    );
  };

  next();
}

morgan.token("id", (req) => req.id);
morgan.token("user", (req) => req.user?.id ?? "anonymous");

export const requestLogger = morgan(":id :method :url :status :response-time ms user=:user", {
  skip: (_req, res) => res.statusCode < 400,
});
