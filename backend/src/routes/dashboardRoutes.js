import { Router } from "express";
import { dashboardSummary } from "../controllers/scanController.js";
import { attachPublicUser } from "../middleware/publicUserMiddleware.js";

export const dashboardRoutes = Router();

dashboardRoutes.get("/me", attachPublicUser, dashboardSummary);
