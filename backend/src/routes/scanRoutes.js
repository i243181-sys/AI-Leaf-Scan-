import { Router } from "express";
import * as scanController from "../controllers/scanController.js";
import { attachPublicUser } from "../middleware/publicUserMiddleware.js";
import { uploadLimiter } from "../middleware/rateLimitMiddleware.js";
import { scanImageUpload } from "../middleware/uploadMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { scanIdParamSchema } from "../validators/scanValidator.js";

export const scanRoutes = Router();

scanRoutes.use(attachPublicUser);
scanRoutes.post("/upload", uploadLimiter, scanImageUpload.single("image"), scanController.uploadScanImage);
scanRoutes.get("/", scanController.listScans);
scanRoutes.get("/history", scanController.predictionHistory);
scanRoutes.get("/:id", validateRequest(scanIdParamSchema), scanController.getScan);
scanRoutes.delete("/:id", validateRequest(scanIdParamSchema), scanController.deleteScan);
