import * as datasetService from "../services/datasetService.js";
import { successResponse } from "../utils/responseUtils.js";
import { writeAuditLog } from "../utils/auditUtils.js";

export async function uploadDataset(req, res, next) {
  try {
    const dataset = await datasetService.createDatasetMetadata(req.user, req.file);
    await writeAuditLog(req, "dataset.upload");

    return successResponse(res, {
      statusCode: 201,
      message: "Dataset metadata stored",
      data: { dataset },
    });
  } catch (error) {
    next(error);
  }
}

export async function listDatasets(req, res, next) {
  try {
    const datasets = await datasetService.listDatasets(req.user);

    return successResponse(res, {
      message: "Datasets fetched",
      data: { datasets },
    });
  } catch (error) {
    next(error);
  }
}

export async function getDataset(req, res, next) {
  try {
    const dataset = await datasetService.getDataset(req.user, req.validated.params.id);

    return successResponse(res, {
      message: "Dataset fetched",
      data: { dataset },
    });
  } catch (error) {
    next(error);
  }
}

export async function deleteDataset(req, res, next) {
  try {
    const dataset = await datasetService.deleteDataset(req.user, req.validated.params.id);
    await writeAuditLog(req, "dataset.delete");

    return successResponse(res, {
      message: "Dataset deleted",
      data: { dataset },
    });
  } catch (error) {
    next(error);
  }
}
