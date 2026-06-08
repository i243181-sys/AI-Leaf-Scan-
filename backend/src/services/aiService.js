import fs from "fs/promises";
import { env } from "../config/env.js";
import { AppError } from "../middleware/errorHandler.js";
import { getModelStatus } from "../ai/modelStatus.js";
import { getPredictionNotReadyMessage } from "../ai/predictionPlaceholder.js";
import { getBayerPakistanRecommendations } from "../data/bayerPakistanRecommendations.js";
import { aiUsageLogStore, predictionHistoryStore, scanImageStore } from "../repositories/usefulDataStore.js";

const RICE_DISEASE_GUIDANCE = {
  "bacterial leaf blight": {
    disease: "Bacterial Leaf Blight",
    severity: "High",
    status: "Action Required",
    symptoms: ["Water-soaked streaks on leaf edges", "Yellowing leaf margins", "Wilted or dried leaf tips"],
    causes: ["Bacterial infection favored by warm, humid weather", "Contaminated water or tools", "Infected seed or plant debris"],
    treatment: [
      "Remove badly infected leaves and avoid moving through wet plants.",
      "Improve field drainage and avoid overhead irrigation.",
      "Consult a local agronomist for approved bactericide options.",
    ],
    prevention: [
      "Use resistant rice varieties when available.",
      "Use clean seed and sanitize tools between plots.",
      "Avoid excessive nitrogen fertilization.",
    ],
  },
  blight: {
    disease: "Blight",
    severity: "High",
    status: "Action Required",
    symptoms: ["Irregular brown or tan lesions", "Rapid leaf drying", "Spreading patches under humid conditions"],
    causes: ["Fungal or bacterial pathogen pressure", "High humidity", "Dense canopy with poor air movement"],
    treatment: [
      "Remove heavily affected leaves where practical.",
      "Reduce leaf wetness and improve airflow.",
      "Use locally recommended control products after expert confirmation.",
    ],
    prevention: [
      "Space plants to reduce humidity around leaves.",
      "Monitor fields after rainfall.",
      "Rotate or manage residue where disease pressure is recurring.",
    ],
  },
  "brown spot": {
    disease: "Brown Spot",
    severity: "Medium",
    status: "Monitor",
    symptoms: ["Small circular brown spots", "Gray or tan spot centers", "Yellowing around lesions"],
    causes: ["Fungal infection", "Nutrient stress", "Drought or poor soil conditions"],
    treatment: [
      "Remove infected debris where feasible.",
      "Correct nutrient deficiencies based on soil testing.",
      "Use a recommended fungicide only when disease pressure is high.",
    ],
    prevention: [
      "Maintain balanced fertility.",
      "Use healthy seed.",
      "Avoid plant stress from poor water management.",
    ],
  },
  "leaf blast": {
    disease: "Leaf Blast",
    severity: "High",
    status: "Immediate Attention Required",
    symptoms: ["Diamond-shaped lesions", "Gray centers with brown borders", "Fast spread during humid weather"],
    causes: ["Magnaporthe oryzae fungal infection", "High humidity", "Excess nitrogen"],
    treatment: [
      "Isolate and monitor affected areas closely.",
      "Avoid excessive nitrogen and reduce leaf wetness.",
      "Apply locally recommended fungicide if confirmed by an expert.",
    ],
    prevention: [
      "Plant resistant varieties.",
      "Use balanced fertilizer rates.",
      "Improve airflow and avoid prolonged leaf wetness.",
    ],
  },
  "leaf smut": {
    disease: "Leaf Smut",
    severity: "Low",
    status: "Monitor",
    symptoms: ["Small dark streaks or spots", "Black powdery spores", "Localized leaf discoloration"],
    causes: ["Fungal spores surviving on plant residue", "Humid conditions", "Susceptible plants"],
    treatment: [
      "Remove infected debris after harvest.",
      "Monitor spread before applying chemical controls.",
      "Confirm diagnosis before treatment because symptoms can resemble other leaf spots.",
    ],
    prevention: [
      "Use clean seed.",
      "Manage field residue.",
      "Rotate disease-prone areas when practical.",
    ],
  },
  tungro: {
    disease: "Tungro",
    severity: "High",
    status: "Immediate Attention Required",
    symptoms: ["Yellow-orange leaf discoloration", "Stunted plant growth", "Reduced tillering"],
    causes: ["Rice tungro viruses", "Green leafhopper transmission", "Nearby infected plants"],
    treatment: [
      "Remove infected plants early to reduce spread.",
      "Manage leafhopper vectors using local extension guidance.",
      "Avoid late planting near infected fields.",
    ],
    prevention: [
      "Use tungro-resistant varieties where available.",
      "Synchronize planting with nearby fields.",
      "Control volunteer rice and alternate hosts.",
    ],
  },
};

function normalizeClassName(className = "") {
  return className
    .toString()
    .trim()
    .toLowerCase()
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ");
}

function confidenceToPercent(confidence) {
  const numericConfidence = Number(confidence);

  if (!Number.isFinite(numericConfidence)) {
    return 0;
  }

  const percent = numericConfidence <= 1 ? numericConfidence * 100 : numericConfidence;
  return Math.round(percent * 10) / 10;
}

function normalizeDetection(prediction) {
  return {
    className: prediction.class,
    confidence: confidenceToPercent(prediction.confidence),
    x: Number(prediction.x ?? 0),
    y: Number(prediction.y ?? 0),
    width: Number(prediction.width ?? 0),
    height: Number(prediction.height ?? 0),
  };
}

function guidanceForClass(className) {
  const normalized = normalizeClassName(className);
  return RICE_DISEASE_GUIDANCE[normalized] ?? {
    disease: className || "Unknown Rice Leaf Finding",
    severity: "Unknown",
    status: "Low Confidence",
    symptoms: [],
    causes: [],
    treatment: ["Upload a clearer rice leaf image and confirm the finding with a local crop expert."],
    prevention: ["Keep monitoring the crop and compare symptoms with field observations."],
  };
}

export async function readModelStatus() {
  return getModelStatus();
}

async function getAuthorizedScanImage(user, scanImageId) {
  if (!scanImageId) {
    return null;
  }

  const scanImage = await scanImageStore.findById(scanImageId);

  if (!scanImage) {
    throw new AppError("Scan image not found", 404);
  }

  if (scanImage.userId !== user.id && user.role !== "admin") {
    throw new AppError("Forbidden", 403);
  }

  return scanImage;
}

export async function createPredictionPlaceholder(user, input) {
  const scanImageId = input.scanImageId ?? input.imageId;

  await getAuthorizedScanImage(user, scanImageId);

  const message = getPredictionNotReadyMessage();

  await aiUsageLogStore.create({
    userId: user.id,
    endpoint: "/api/v1/predict",
    requestCount: 1,
    tokenCount: 0,
  });
  await predictionHistoryStore.create({
    userId: user.id,
    scanImageId,
    cropHint: input.cropHint,
    status: "not_trained",
    message,
  });

  throw new AppError(message, 501);
}

async function requestRoboflowInference(scanImage) {
  const imageBase64 = await fs.readFile(scanImage.path, { encoding: "base64" });
  const endpoint = new URL(`${env.ROBOFLOW_API_URL.replace(/\/$/, "")}/${env.ROBOFLOW_MODEL_ID}`);

  endpoint.searchParams.set("api_key", env.ROBOFLOW_API_KEY);
  endpoint.searchParams.set("confidence", String(env.ROBOFLOW_CONFIDENCE));
  endpoint.searchParams.set("overlap", String(env.ROBOFLOW_OVERLAP));

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: imageBase64,
  });

  if (!response.ok) {
    throw new AppError(
      response.status === 401 || response.status === 403
        ? "Roboflow API key or model access is invalid"
        : "Roboflow inference failed",
      502,
    );
  }

  return response.json();
}

function buildPredictionResult(roboflowResult) {
  const detections = Array.isArray(roboflowResult.predictions)
    ? roboflowResult.predictions.map(normalizeDetection).sort((a, b) => b.confidence - a.confidence)
    : [];

  const topDetection = detections[0];

  if (!topDetection) {
    return {
      crop: "Rice",
      disease: "No rice disease detected",
      confidence: 0,
      severity: "Unknown",
      status: "No Detection",
      message: "Roboflow did not return any rice disease detections above the configured confidence threshold.",
      symptoms: [],
      causes: [],
      treatment: ["Try another clear image with the affected leaf filling most of the frame."],
      prevention: ["Continue regular field monitoring and compare visible symptoms before taking treatment action."],
      productRecommendations: [],
      productRecommendationNote: "No Bayer Pakistan product is suggested because no rice disease was detected above the configured confidence threshold.",
      productRecommendationSource: getBayerPakistanRecommendations().sourceUrl,
      detections,
      image: roboflowResult.image,
      model: {
        provider: "roboflow",
        modelId: env.ROBOFLOW_MODEL_ID,
      },
    };
  }

  const guidance = guidanceForClass(topDetection.className);
  const normalizedDiseaseName = normalizeClassName(guidance.disease);
  const productRecommendation = getBayerPakistanRecommendations(normalizedDiseaseName);

  return {
    crop: "Rice",
    disease: guidance.disease,
    confidence: topDetection.confidence,
    severity: guidance.severity,
    status: guidance.status,
    message: `${guidance.disease} detected with ${topDetection.confidence}% confidence.`,
    symptoms: guidance.symptoms,
    causes: guidance.causes,
    treatment: guidance.treatment,
    prevention: guidance.prevention,
    productRecommendations: productRecommendation.products,
    productRecommendationNote: productRecommendation.note,
    productRecommendationSource: productRecommendation.sourceUrl,
    detections,
    image: roboflowResult.image,
    model: {
      provider: "roboflow",
      modelId: env.ROBOFLOW_MODEL_ID,
    },
  };
}

export async function createPrediction(user, input) {
  if (!env.ROBOFLOW_API_KEY) {
    return createPredictionPlaceholder(user, input);
  }

  const scanImageId = input.scanImageId ?? input.imageId;
  const scanImage = await getAuthorizedScanImage(user, scanImageId);

  if (!scanImage) {
    throw new AppError("scanImageId is required for Roboflow inference", 400);
  }

  const roboflowResult = await requestRoboflowInference(scanImage);
  const prediction = buildPredictionResult(roboflowResult);

  await aiUsageLogStore.create({
    userId: user.id,
    endpoint: "/api/v1/predict",
    requestCount: 1,
    tokenCount: 0,
  });
  await predictionHistoryStore.create({
    userId: user.id,
    scanImageId,
    cropHint: input.cropHint,
    status: "completed",
    message: prediction.message,
    crop: prediction.crop,
    disease: prediction.disease,
    confidence: prediction.confidence,
    severity: prediction.severity,
  });

  return prediction;
}
