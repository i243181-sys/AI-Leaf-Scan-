import { Router } from "express";
import * as diseaseController from "../controllers/diseaseController.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { diseaseIdParamSchema, listDiseasesSchema } from "../validators/diseaseValidator.js";

export const diseaseRoutes = Router();

diseaseRoutes.get("/", validateRequest(listDiseasesSchema), diseaseController.listDiseases);
diseaseRoutes.get("/:id", validateRequest(diseaseIdParamSchema), diseaseController.getDisease);
