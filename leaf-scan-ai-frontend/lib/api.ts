import type { PredictionResult } from "@/lib/mock-data";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000/api/v1";

type ApiOptions = {
  method?: "GET" | "POST" | "PATCH" | "DELETE";
  body?: unknown;
  formData?: FormData;
};

export type ApiResponse<T> = {
  success: boolean;
  message: string;
  data?: T;
  errors?: Array<{ field?: string; message: string }>;
};

async function apiRequest<T>(path: string, options: ApiOptions = {}): Promise<ApiResponse<T>> {
  const headers = new Headers();

  let body: BodyInit | undefined;

  if (options.formData) {
    body = options.formData;
  } else if (options.body) {
    headers.set("Content-Type", "application/json");
    body = JSON.stringify(options.body);
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: options.method ?? "GET",
    headers,
    body,
  });

  const payload = (await response.json()) as ApiResponse<T>;

  return payload;
}

export type DiseaseInfo = {
  id: string;
  slug: string;
  crop: string;
  disease: string;
  severity: "High" | "Medium" | "Low" | "None" | "Unknown";
  warningLevel: string;
  symptoms: string[];
  causes: string[];
  treatment: string[];
  prevention: string[];
};

export function listDiseases(filters: { crop?: string; severity?: string; search?: string } = {}) {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value) params.set(key, value);
  });

  const suffix = params.toString() ? `?${params.toString()}` : "";
  return apiRequest<{ diseases: DiseaseInfo[] }>(`/diseases${suffix}`);
}

export function getDisease(idOrSlug: string) {
  return apiRequest<{ disease: DiseaseInfo }>(`/diseases/${encodeURIComponent(idOrSlug)}`);
}

export type ScanImage = {
  id: string;
  originalFilename: string;
  storedFilename: string;
  mimeType: string;
  size: number;
  uploadedAt: string;
};

export function uploadScanImage(file: File) {
  const formData = new FormData();
  formData.append("image", file);

  return apiRequest<{ scanImage: ScanImage }>("/scans/upload", {
    method: "POST",
    formData,
  });
}

export function listScans() {
  return apiRequest<{ scans: ScanImage[] }>("/scans");
}

export function getPredictionHistory() {
  return apiRequest<{ history: unknown[] }>("/scans/history");
}

export function getDashboardSummary() {
  return apiRequest<{ summary: unknown }>("/dashboard/me");
}

export function getModelStatus() {
  return apiRequest<{ trained: boolean; status: string; message: string }>("/model/status");
}

export function requestPrediction(input: { scanImageId?: string; imageId?: string; cropHint?: string }) {
  return apiRequest<{ prediction: PredictionResult }>("/predict", {
    method: "POST",
    body: input,
  });
}
