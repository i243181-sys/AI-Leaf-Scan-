import cors from "cors";
import express from "express";
import helmet from "helmet";
import { corsOptions } from "./config/cors.js";
import { env } from "./config/env.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";
import { generalLimiter } from "./middleware/rateLimitMiddleware.js";
import { requestContext, requestLogger } from "./middleware/requestLogger.js";
import { aiRoutes } from "./routes/aiRoutes.js";
import { dashboardRoutes } from "./routes/dashboardRoutes.js";
import { datasetRoutes } from "./routes/datasetRoutes.js";
import { diseaseRoutes } from "./routes/diseaseRoutes.js";
import { healthRoutes } from "./routes/healthRoutes.js";
import { scanRoutes } from "./routes/scanRoutes.js";

export const app = express();

app.disable("x-powered-by");
app.set("trust proxy", 1);

app.use(requestContext);
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "same-site" },
    hsts: env.isProduction ? undefined : false,
  }),
);
app.use(cors(corsOptions));
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: false, limit: "1mb" }));
app.use(requestLogger);

app.use("/api/v1", generalLimiter);
app.use("/api/v1/health", healthRoutes);
app.use("/api/v1/datasets", datasetRoutes);
app.use("/api/v1/diseases", diseaseRoutes);
app.use("/api/v1/scans", scanRoutes);
app.use("/api/v1/dashboard", dashboardRoutes);
app.use("/api/v1", aiRoutes);

app.use(notFoundHandler);
app.use(errorHandler);
