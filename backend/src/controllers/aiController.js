import * as aiService from "../services/aiService.js";
import { successResponse } from "../utils/responseUtils.js";

export async function modelStatus(_req, res, next) {
  try {
    const status = await aiService.readModelStatus();

    return successResponse(res, {
      message: "Model status fetched",
      data: status,
    });
  } catch (error) {
    next(error);
  }
}

export async function predict(req, res, next) {
  try {
    const prediction = await aiService.createPrediction(req.user, req.validated.body);

    return successResponse(res, {
      message: "Prediction completed",
      data: { prediction },
    });
  } catch (error) {
    next(error);
  }
}
