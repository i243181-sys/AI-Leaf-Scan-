import { Router } from "express";
import * as datasetController from "../controllers/datasetController.js";
import { attachPublicUser } from "../middleware/publicUserMiddleware.js";
import { uploadLimiter } from "../middleware/rateLimitMiddleware.js";
import { datasetUpload } from "../middleware/uploadMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { datasetIdParamSchema } from "../validators/datasetValidator.js";

export const datasetRoutes = Router();

datasetRoutes.use(attachPublicUser);
datasetRoutes.post("/upload", uploadLimiter, datasetUpload.single("dataset"), datasetController.uploadDataset);
datasetRoutes.get("/", datasetController.listDatasets);
datasetRoutes.get("/:id", validateRequest(datasetIdParamSchema), datasetController.getDataset);
datasetRoutes.delete("/:id", validateRequest(datasetIdParamSchema), datasetController.deleteDataset);
