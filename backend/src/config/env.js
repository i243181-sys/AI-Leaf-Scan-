import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { z } from "zod";

const backendEnvPath = fileURLToPath(new URL("../../.env", import.meta.url));

dotenv.config({ path: backendEnvPath });

const optionalTrimmedString = z.preprocess(
  (value) => (typeof value === "string" && value.trim() === "" ? undefined : value),
  z.string().trim().optional(),
);

function defaultedTrimmedString(defaultValue) {
  return z.preprocess(
    (value) => (typeof value === "string" && value.trim() === "" ? undefined : value),
    z.string().trim().min(1).default(defaultValue),
  );
}

function boundedNumber(defaultValue, min = 0, max = 100) {
  return z.preprocess(
    (value) => (typeof value === "string" && value.trim() === "" ? undefined : value),
    z.coerce.number().min(min).max(max).default(defaultValue),
  );
}

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().positive().default(5000),
  MONGODB_URI: defaultedTrimmedString("mongodb://127.0.0.1:27017/leafscan_ai"),
  MONGODB_DB_NAME: optionalTrimmedString,
  ALLOWED_ORIGIN: z.string().default("http://localhost:3000"),
  UPLOAD_DIR: z.string().default("uploads"),
  MAX_IMAGE_SIZE_MB: z.coerce.number().positive().default(5),
  MAX_DOCUMENT_SIZE_MB: z.coerce.number().positive().default(25),
  ROBOFLOW_API_KEY: optionalTrimmedString,
  ROBOFLOW_API_URL: defaultedTrimmedString("https://serverless.roboflow.com").pipe(z.string().url()),
  ROBOFLOW_MODEL_ID: defaultedTrimmedString("rice-leaf-disease-detection-oadkt/1"),
  ROBOFLOW_CONFIDENCE: boundedNumber(40),
  ROBOFLOW_OVERLAP: boundedNumber(30),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  const issues = parsed.error.issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`);
  throw new Error(`Invalid environment configuration: ${issues.join("; ")}`);
}

export const env = {
  ...parsed.data,
  allowedOrigins: parsed.data.ALLOWED_ORIGIN.split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
  isProduction: parsed.data.NODE_ENV === "production",
  isTest: parsed.data.NODE_ENV === "test",
};
