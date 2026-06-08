import { randomUUID } from "crypto";
import mongoose from "mongoose";

function uuid() {
  return randomUUID();
}

const baseOptions = {
  versionKey: false,
  toJSON: { virtuals: true },
  toObject: { virtuals: true },
};

const userSchema = new mongoose.Schema(
  {
    _id: { type: String, default: uuid },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    passwordHash: { type: String, required: true },
    role: { type: String, default: "user", index: true },
    lastLoginAt: Date,
    failedLoginAttempts: { type: Number, default: 0 },
    lockedUntil: Date,
  },
  { ...baseOptions, timestamps: true },
);

const diseaseInfoSchema = new mongoose.Schema(
  {
    _id: { type: String, default: uuid },
    slug: { type: String, required: true, unique: true, index: true },
    crop: { type: String, required: true, index: true },
    disease: { type: String, required: true, index: true },
    severity: { type: String, required: true, index: true },
    warningLevel: { type: String, required: true },
    symptoms: { type: [String], default: [] },
    causes: { type: [String], default: [] },
    treatment: { type: [String], default: [] },
    prevention: { type: [String], default: [] },
  },
  { ...baseOptions, timestamps: true },
);

const scanImageSchema = new mongoose.Schema(
  {
    _id: { type: String, default: uuid },
    userId: { type: String, required: true, index: true },
    originalFilename: { type: String, required: true },
    storedFilename: { type: String, required: true },
    mimeType: { type: String, required: true },
    size: { type: Number, required: true },
    path: { type: String, required: true },
    uploadedAt: { type: Date, default: Date.now, index: true },
  },
  baseOptions,
);

const predictionHistorySchema = new mongoose.Schema(
  {
    _id: { type: String, default: uuid },
    userId: { type: String, required: true, index: true },
    scanImageId: { type: String, index: true },
    cropHint: String,
    status: { type: String, default: "not_trained", index: true },
    message: { type: String, required: true },
    crop: String,
    disease: String,
    confidence: Number,
    severity: String,
    createdAt: { type: Date, default: Date.now, index: true },
  },
  baseOptions,
);

const auditLogSchema = new mongoose.Schema(
  {
    _id: { type: String, default: uuid },
    userId: { type: String, index: true },
    action: { type: String, required: true },
    route: { type: String, required: true },
    method: { type: String, required: true },
    ipAddress: { type: String, required: true },
    createdAt: { type: Date, default: Date.now, index: true },
  },
  baseOptions,
);

const aiUsageLogSchema = new mongoose.Schema(
  {
    _id: { type: String, default: uuid },
    userId: { type: String, required: true, index: true },
    endpoint: { type: String, required: true, index: true },
    requestCount: { type: Number, default: 1 },
    tokenCount: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now, index: true },
  },
  baseOptions,
);

export const User = mongoose.models.User ?? mongoose.model("User", userSchema);
export const DiseaseInfo = mongoose.models.DiseaseInfo ?? mongoose.model("DiseaseInfo", diseaseInfoSchema);
export const ScanImage = mongoose.models.ScanImage ?? mongoose.model("ScanImage", scanImageSchema);
export const PredictionHistory =
  mongoose.models.PredictionHistory ?? mongoose.model("PredictionHistory", predictionHistorySchema);
export const AuditLog = mongoose.models.AuditLog ?? mongoose.model("AuditLog", auditLogSchema);
export const AiUsageLog = mongoose.models.AiUsageLog ?? mongoose.model("AiUsageLog", aiUsageLogSchema);

export const mongoModels = [User, DiseaseInfo, ScanImage, PredictionHistory, AuditLog, AiUsageLog];

