import fs from "fs/promises";
import { randomUUID } from "crypto";
import { AppError } from "../middleware/errorHandler.js";

export async function createDatasetMetadata(_user, file) {
  if (!file) {
    throw new AppError("Dataset file is required", 400);
  }

  try {
    await fs.unlink(file.path);
  } catch {
    // Dataset uploads are not persisted in the rice demo database.
  }

  return {
    id: randomUUID(),
    originalFilename: file.originalname,
    mimeType: file.mimetype,
    size: file.size,
    stored: false,
    message: "Dataset files are not stored. MongoDB keeps only disease, scan, and prediction records for this rice app.",
  };
}

export async function listDatasets() {
  return [];
}

export async function getDataset() {
  throw new AppError("Dataset storage is disabled for this rice detection app", 404);
}

export async function deleteDataset() {
  throw new AppError("Dataset storage is disabled for this rice detection app", 404);
}

