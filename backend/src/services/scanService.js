import fs from "fs/promises";
import { getModelStatus } from "../ai/modelStatus.js";
import { AppError } from "../middleware/errorHandler.js";
import {
  attachScanImagesToHistory,
  predictionHistoryStore,
  scanImageStore,
} from "../repositories/usefulDataStore.js";

function canAccess(user, record) {
  return user.role === "admin" || record.userId === user.id;
}

async function withLatestPrediction(scans) {
  const histories = await predictionHistoryStore.findByScanIds(
    scans.map((scan) => scan.id),
    { takePerScan: 1 },
  );
  const historyByScanId = new Map(histories.map((history) => [history.scanImageId, history]));

  return scans.map((scan) => ({
    ...scan,
    predictionHistories: historyByScanId.has(scan.id) ? [historyByScanId.get(scan.id)] : [],
  }));
}

export async function createScanImage(user, file) {
  if (!file) {
    throw new AppError("Scan image is required", 400);
  }

  return scanImageStore.create({
    userId: user.id,
    originalFilename: file.originalname,
    storedFilename: file.filename,
    mimeType: file.mimetype,
    size: file.size,
    path: file.path,
  });
}

export async function listScanImages(user) {
  const scans = await scanImageStore.findManyForUser(user);
  return withLatestPrediction(scans);
}

export async function getScanImage(user, id) {
  const scan = await scanImageStore.findById(id);

  if (!scan) {
    throw new AppError("Scan image not found", 404);
  }

  if (!canAccess(user, scan)) {
    throw new AppError("Forbidden", 403);
  }

  const histories = await predictionHistoryStore.findByScanIds([scan.id]);
  return {
    ...scan,
    predictionHistories: histories,
  };
}

export async function deleteScanImage(user, id) {
  const scan = await getScanImage(user, id);

  await scanImageStore.deleteById(scan.id);

  try {
    await fs.unlink(scan.path);
  } catch {
    // Uploaded files are temporary; deleting metadata should not fail if the file is gone.
  }

  return scan;
}

export async function listPredictionHistory(user) {
  const history = await predictionHistoryStore.findManyForUser(user);
  return attachScanImagesToHistory(history);
}

export async function getDashboardSummary(user) {
  const [totalScanImages, totalPredictionRequests, notTrainedRequests, completedPredictions, recentHistory] =
    await Promise.all([
      scanImageStore.countForUser(user),
      predictionHistoryStore.countForUser(user),
      predictionHistoryStore.countForUser(user, { status: "not_trained" }),
      predictionHistoryStore.countForUser(user, { status: "completed" }),
      predictionHistoryStore.findManyForUser(user, { take: 10 }),
    ]);

  return {
    totalScanImages,
    totalPredictionRequests,
    notTrainedRequests,
    completedPredictions,
    modelStatus: getModelStatus().status,
    recentHistory: await attachScanImagesToHistory(recentHistory),
  };
}

