import { Router } from "express";
import * as aiController from "../controllers/aiController.js";
import { attachPublicUser } from "../middleware/publicUserMiddleware.js";
import { aiLimiter } from "../middleware/rateLimitMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { predictionSchema } from "../validators/aiValidator.js";

export const aiRoutes = Router();

aiRoutes.get("/model/status", aiController.modelStatus);
aiRoutes.post("/predict", attachPublicUser, aiLimiter, validateRequest(predictionSchema), aiController.predict);
