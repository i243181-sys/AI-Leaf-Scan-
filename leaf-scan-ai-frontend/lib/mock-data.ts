// Mock data for LeafScan AI

export const mockPredictionResult = {
  crop: "Rice",
  disease: "Leaf Blast",
  confidence: 82.4,
  severity: "High" as const,
  status: "Immediate Attention Required",
  symptoms: [
    "Diamond-shaped lesions",
    "Gray centers with brown borders",
    "Fast spread during humid weather"
  ],
  causes: [
    "Magnaporthe oryzae fungal infection",
    "High humidity",
    "Excess nitrogen"
  ],
  treatment: [
    "Isolate and monitor affected areas closely",
    "Avoid excessive nitrogen and reduce leaf wetness",
    "Apply locally recommended fungicide if confirmed by an expert"
  ],
  prevention: [
    "Plant resistant varieties",
    "Use balanced fertilizer rates",
    "Improve airflow and avoid prolonged leaf wetness"
  ]
}

export const mockHealthyResult = {
  crop: "Rice",
  disease: "No rice disease detected",
  confidence: 96.1,
  severity: "None" as const,
  status: "Healthy",
  symptoms: [],
  causes: [],
  treatment: [],
  prevention: [
    "Continue regular monitoring",
    "Maintain proper watering schedule",
    "Ensure adequate sunlight exposure",
    "Apply balanced fertilizer as needed"
  ]
}

export const mockLowConfidenceResult = {
  crop: "Unknown",
  disease: "Unable to determine",
  confidence: 42.3,
  severity: "Unknown" as const,
  status: "Low Confidence",
  symptoms: [],
  causes: [],
  treatment: [],
  prevention: []
}

export const supportedCrops = [
  {
    name: "Rice",
    diseaseCount: 6,
    icon: "🌾",
    hasHealthy: false,
    modelId: "rice-leaf-disease-detection-oadkt/1",
    provider: "Roboflow",
    note: "The active model is specialized for rice leaf disease object detection."
  },
]

export const diseaseGuide = [
  {
    id: 1,
    name: "Leaf Blast",
    crop: "Rice",
    severity: "High",
    symptoms: ["Diamond-shaped lesions", "Gray centers", "Brown borders"],
    prevention: "Use resistant varieties, balanced nitrogen, and reduce prolonged leaf wetness",
    productPriority: "Fungicide discussion",
    suggestedProducts: ["NATIVO 75% WG", "ANTRACOL 70% WP", "ALIETTE 80% WP"]
  },
  {
    id: 2,
    name: "Brown Spot",
    crop: "Rice",
    severity: "Medium",
    symptoms: ["Circular brown spots", "Tan centers", "Yellow halos"],
    prevention: "Improve nutrition, use healthy seed, and reduce plant stress",
    productPriority: "Fungicide discussion",
    suggestedProducts: ["NATIVO 75% WG", "ANTRACOL 70% WP", "ALIETTE 80% WP"]
  },
  {
    id: 3,
    name: "Leaf Smut",
    crop: "Rice",
    severity: "Low",
    symptoms: ["Small dark streaks", "Black powdery spores", "Localized discoloration"],
    prevention: "Use clean seed, manage residue, and confirm symptoms before chemical action",
    productPriority: "Fungicide discussion",
    suggestedProducts: ["NATIVO 75% WG", "ANTRACOL 70% WP"]
  },
  {
    id: 4,
    name: "Blight",
    crop: "Rice",
    severity: "High",
    symptoms: ["Irregular lesions", "Rapid leaf drying", "Spreading patches"],
    prevention: "Confirm pathogen type, reduce leaf wetness, and improve airflow",
    productPriority: "Confirm pathogen first",
    suggestedProducts: ["NATIVO 75% WG", "ANTRACOL 70% WP", "ALIETTE 80% WP"]
  },
  {
    id: 5,
    name: "Bacterial Leaf Blight",
    crop: "Rice",
    severity: "High",
    symptoms: ["Water-soaked streaks", "Yellow margins", "Dried leaf tips"],
    prevention: "Use resistant varieties, clean seed, sanitation, and careful water management",
    productPriority: "No direct Bayer product match",
    suggestedProducts: []
  },
  {
    id: 6,
    name: "Tungro",
    crop: "Rice",
    severity: "High",
    symptoms: ["Yellow-orange leaves", "Stunted plants", "Reduced tillering"],
    prevention: "Remove infected plants early and manage green leafhopper vectors",
    productPriority: "Vector management discussion",
    suggestedProducts: ["SIVANTO", "CONFIDOR 20%SL"]
  },
]

export const dashboardStats = {
  totalScans: 64,
  healthyPlants: 18,
  diseasedPlants: 46,
  mostDetectedDisease: "Rice Leaf Blast",
  averageConfidence: 82.7
}

export const diseaseDistribution = [
  { name: "Leaf Blast", value: 21, fill: "var(--color-chart-1)" },
  { name: "Brown Spot", value: 12, fill: "var(--color-chart-2)" },
  { name: "Tungro", value: 7, fill: "var(--color-chart-3)" },
  { name: "No Detection", value: 18, fill: "var(--color-chart-4)" },
  { name: "Other Rice Findings", value: 6, fill: "var(--color-chart-5)" }
]

export const cropWiseScans = [
  { crop: "Rice", scans: 64 },
  { crop: "Leaf Blast", scans: 21 },
  { crop: "Brown Spot", scans: 12 },
  { crop: "Tungro", scans: 7 },
  { crop: "No Detection", scans: 18 }
]

export const monthlyTrend = [
  { month: "Jan", scans: 12 },
  { month: "Feb", scans: 19 },
  { month: "Mar", scans: 25 },
  { month: "Apr", scans: 32 },
  { month: "May", scans: 40 }
]

export const recentScans = [
  { id: 1, date: "7 Jun 2026", crop: "Rice", disease: "Leaf Blast", confidence: 82.4, severity: "High", status: "Immediate Attention Required" },
  { id: 2, date: "7 Jun 2026", crop: "Rice", disease: "Brown Spot", confidence: 76.8, severity: "Medium", status: "Monitor" },
  { id: 3, date: "6 Jun 2026", crop: "Rice", disease: "No rice disease detected", confidence: 0, severity: "Unknown", status: "No Detection" },
  { id: 4, date: "6 Jun 2026", crop: "Rice", disease: "Tungro", confidence: 71.5, severity: "High", status: "Immediate Attention Required" },
  { id: 5, date: "5 Jun 2026", crop: "Rice", disease: "Leaf Smut", confidence: 68.9, severity: "Low", status: "Monitor" },
  { id: 6, date: "5 Jun 2026", crop: "Rice", disease: "Bacterial Leaf Blight", confidence: 79.2, severity: "High", status: "Action Required" },
]

export const bayerProductCatalog = [
  {
    name: "NATIVO 75% WG",
    company: "Bayer Pakistan",
    category: "Fungicide",
    priority: "Primary discussion option",
    suitedFor: "Fungal-style rice detections such as Leaf Blast, Brown Spot, Leaf Smut, or confirmed Blight",
    note: "Verify the official label, rice crop registration, dose, timing, and local advisory before use."
  },
  {
    name: "ANTRACOL 70% WP",
    company: "Bayer Pakistan",
    category: "Fungicide",
    priority: "Alternate discussion option",
    suitedFor: "Fungal disease management discussion after diagnosis confirmation",
    note: "Do not substitute it for bacterial disease management unless an expert confirms label fit."
  },
  {
    name: "ALIETTE 80% WP",
    company: "Bayer Pakistan",
    category: "Fungicide",
    priority: "Label-check option",
    suitedFor: "Disease cases where the label and agronomist confirm suitability",
    note: "Best treated as a label-check product rather than an automatic recommendation."
  },
  {
    name: "SIVANTO",
    company: "Bayer Pakistan",
    category: "Insecticide",
    priority: "Vector management discussion",
    suitedFor: "Tungro vector management discussion because Tungro is spread by insect vectors",
    note: "This does not cure Tungro-infected plants; use only for confirmed vector pressure and label fit."
  },
  {
    name: "CONFIDOR 20%SL",
    company: "Bayer Pakistan",
    category: "Insecticide",
    priority: "Alternate vector option",
    suitedFor: "Insect vector management discussion after local pest identification",
    note: "Confirm local registration, target pest, dose, timing, and resistance management guidance."
  }
]

export type SeverityLevel = "High" | "Medium" | "Low" | "None" | "Unknown"

export interface PredictionDetection {
  className: string
  confidence: number
  x: number
  y: number
  width: number
  height: number
}

export interface ProductRecommendation {
  name: string
  company: string
  category: string
  application: string
  relevance: string
  reason: string
  safetyNote: string
  sourceUrl: string
}

export interface PredictionResult {
  crop: string
  disease: string
  confidence: number
  severity: SeverityLevel
  status: string
  message?: string
  symptoms: string[]
  causes: string[]
  treatment: string[]
  prevention: string[]
  productRecommendations?: ProductRecommendation[]
  productRecommendationNote?: string
  productRecommendationSource?: string
  detections?: PredictionDetection[]
  image?: {
    width: number
    height: number
  }
  model?: {
    provider: string
    modelId: string
  }
}
