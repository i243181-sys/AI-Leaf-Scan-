import fs from "fs";
import path from "path";
import multer from "multer";
import { randomUUID } from "crypto";
import { env } from "../config/env.js";
import { AppError } from "./errorHandler.js";

const allowedDatasetTypes = new Map([
  [".csv", ["text/csv", "application/csv", "application/vnd.ms-excel"]],
  [".json", ["application/json"]],
  [".xlsx", ["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"]],
]);

const allowedImageTypes = new Map([
  [".jpg", ["image/jpeg"]],
  [".jpeg", ["image/jpeg"]],
  [".png", ["image/png"]],
  [".webp", ["image/webp"]],
]);

const uploadRoot = path.resolve(process.cwd(), env.UPLOAD_DIR);

fs.mkdirSync(uploadRoot, { recursive: true });

const storage = multer.diskStorage({
  destination(_req, _file, callback) {
    callback(null, uploadRoot);
  },
  filename(_req, file, callback) {
    const extension = path.extname(file.originalname).toLowerCase();
    callback(null, `${randomUUID()}${extension}`);
  },
});

function datasetFileFilter(_req, file, callback) {
  const extension = path.extname(file.originalname).toLowerCase();
  const allowedMimeTypes = allowedDatasetTypes.get(extension);

  if (!allowedMimeTypes || !allowedMimeTypes.includes(file.mimetype)) {
    callback(new AppError("Unsupported dataset file type", 400));
    return;
  }

  callback(null, true);
}

function imageFileFilter(_req, file, callback) {
  const extension = path.extname(file.originalname).toLowerCase();
  const allowedMimeTypes = allowedImageTypes.get(extension);

  if (!allowedMimeTypes || !allowedMimeTypes.includes(file.mimetype)) {
    callback(new AppError("Unsupported image file type", 400));
    return;
  }

  callback(null, true);
}

export const datasetUpload = multer({
  storage,
  fileFilter: datasetFileFilter,
  limits: {
    fileSize: env.MAX_DOCUMENT_SIZE_MB * 1024 * 1024,
    files: 1,
  },
});

export const scanImageUpload = multer({
  storage,
  fileFilter: imageFileFilter,
  limits: {
    fileSize: env.MAX_IMAGE_SIZE_MB * 1024 * 1024,
    files: 1,
  },
});
