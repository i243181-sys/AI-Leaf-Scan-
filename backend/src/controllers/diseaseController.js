import * as diseaseService from "../services/diseaseService.js";
import { successResponse } from "../utils/responseUtils.js";
import { writeAuditLog } from "../utils/auditUtils.js";

export async function listDiseases(req, res, next) {
  try {
    const diseases = await diseaseService.listDiseases(req.validated.query);

    return successResponse(res, {
      message: "Diseases fetched",
      data: { diseases },
    });
  } catch (error) {
    next(error);
  }
}

export async function getDisease(req, res, next) {
  try {
    const disease = await diseaseService.getDisease(req.validated.params.id);

    return successResponse(res, {
      message: "Disease fetched",
      data: { disease },
    });
  } catch (error) {
    next(error);
  }
}

export async function createDisease(req, res, next) {
  try {
    const disease = await diseaseService.createDisease(req.validated.body);
    await writeAuditLog(req, "admin.create_disease");

    return successResponse(res, {
      statusCode: 201,
      message: "Disease created",
      data: { disease },
    });
  } catch (error) {
    next(error);
  }
}

export async function updateDisease(req, res, next) {
  try {
    const disease = await diseaseService.updateDisease(req.validated.params.id, req.validated.body);
    await writeAuditLog(req, "admin.update_disease");

    return successResponse(res, {
      message: "Disease updated",
      data: { disease },
    });
  } catch (error) {
    next(error);
  }
}

export async function deleteDisease(req, res, next) {
  try {
    const disease = await diseaseService.deleteDisease(req.validated.params.id);
    await writeAuditLog(req, "admin.delete_disease");

    return successResponse(res, {
      message: "Disease deleted",
      data: { disease },
    });
  } catch (error) {
    next(error);
  }
}

export async function seedDiseases(req, res, next) {
  try {
    const diseases = await diseaseService.seedDefaultDiseases();
    await writeAuditLog(req, "admin.seed_diseases");

    return successResponse(res, {
      message: "Default diseases seeded",
      data: { diseases },
    });
  } catch (error) {
    next(error);
  }
}
