import { defaultDiseaseCatalog } from "../data/diseaseCatalog.js";
import { AppError } from "../middleware/errorHandler.js";
import { diseaseStore } from "../repositories/usefulDataStore.js";
import { createSlug } from "../utils/slugUtils.js";

function toDiseaseData(data) {
  const next = { ...data };

  if (data.crop && data.disease) {
    next.slug = createSlug(data.crop, data.disease);
  }

  for (const field of ["symptoms", "causes", "treatment", "prevention"]) {
    if (field in next) {
      next[field] = Array.isArray(next[field]) ? next[field] : [];
    }
  }

  return next;
}

export async function seedDefaultDiseases() {
  const created = [];

  for (const disease of defaultDiseaseCatalog) {
    const slug = createSlug(disease.crop, disease.disease);
    const record = await diseaseStore.upsertBySlug(slug, {
      ...toDiseaseData(disease),
      slug,
    });
    created.push(record);
  }

  return created;
}

export async function listDiseases(filters = {}) {
  return diseaseStore.findMany(filters);
}

export async function getDisease(idOrSlug) {
  const disease = await diseaseStore.findByIdOrSlug(idOrSlug);

  if (!disease) {
    throw new AppError("Disease information not found", 404);
  }

  return disease;
}

export async function createDisease(data) {
  const payload = toDiseaseData(data);

  try {
    return await diseaseStore.create(payload);
  } catch (error) {
    if (error?.code === 11000) {
      throw new AppError("Disease information already exists", 409);
    }
    throw error;
  }
}

export async function updateDisease(idOrSlug, data) {
  const existing = await getDisease(idOrSlug);
  const merged = {
    crop: data.crop ?? existing.crop,
    disease: data.disease ?? existing.disease,
  };

  const payload = toDiseaseData({
    ...data,
    ...(data.crop || data.disease ? merged : {}),
  });

  const disease = await diseaseStore.update(existing.id, payload);

  if (!disease) {
    throw new AppError("Disease information not found", 404);
  }

  return disease;
}

export async function deleteDisease(idOrSlug) {
  const existing = await getDisease(idOrSlug);

  await diseaseStore.deleteById(existing.id);

  return existing;
}

