import * as scanService from "../services/scanService.js";
import { successResponse } from "../utils/responseUtils.js";
import { writeAuditLog } from "../utils/auditUtils.js";

export async function uploadScanImage(req, res, next) {
  try {
    const scanImage = await scanService.createScanImage(req.user, req.file);
    await writeAuditLog(req, "scan.upload");

    return successResponse(res, {
      statusCode: 201,
      message: "Scan image uploaded",
      data: { scanImage },
    });
  } catch (error) {
    next(error);
  }
}

export async function listScans(req, res, next) {
  try {
    const scans = await scanService.listScanImages(req.user);

    return successResponse(res, {
      message: "Scans fetched",
      data: { scans },
    });
  } catch (error) {
    next(error);
  }
}

export async function getScan(req, res, next) {
  try {
    const scan = await scanService.getScanImage(req.user, req.validated.params.id);

    return successResponse(res, {
      message: "Scan fetched",
      data: { scan },
    });
  } catch (error) {
    next(error);
  }
}

export async function deleteScan(req, res, next) {
  try {
    const scan = await scanService.deleteScanImage(req.user, req.validated.params.id);
    await writeAuditLog(req, "scan.delete");

    return successResponse(res, {
      message: "Scan deleted",
      data: { scan },
    });
  } catch (error) {
    next(error);
  }
}

export async function predictionHistory(req, res, next) {
  try {
    const history = await scanService.listPredictionHistory(req.user);

    return successResponse(res, {
      message: "Prediction history fetched",
      data: { history },
    });
  } catch (error) {
    next(error);
  }
}

export async function dashboardSummary(req, res, next) {
  try {
    const summary = await scanService.getDashboardSummary(req.user);

    return successResponse(res, {
      message: "Dashboard summary fetched",
      data: { summary },
    });
  } catch (error) {
    next(error);
  }
}
