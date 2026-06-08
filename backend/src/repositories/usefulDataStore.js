import { randomUUID } from "crypto";
import { connectDatabase, isUsingMemoryDatabase } from "../config/database.js";
import {
  AiUsageLog,
  AuditLog,
  DiseaseInfo,
  PredictionHistory,
  ScanImage,
  User,
  mongoModels,
} from "../models/mongoModels.js";

const memory = {
  users: new Map(),
  diseases: new Map(),
  scanImages: new Map(),
  predictionHistories: new Map(),
  aiUsageLogs: new Map(),
  auditLogs: new Map(),
};

function now() {
  return new Date();
}

function clone(record) {
  if (!record) return null;
  return structuredClone(record);
}

function toRecord(document) {
  if (!document) return null;
  const plain = document.toObject ? document.toObject() : document;
  const { _id, __v, ...rest } = plain;
  return {
    ...rest,
    id: plain.id ?? _id,
  };
}

function sortByDateDesc(records, field) {
  return records.toSorted((a, b) => new Date(b[field]).getTime() - new Date(a[field]).getTime());
}

function createMemoryRecord(collection, data, options = {}) {
  const timestamp = now();
  const id = data.id ?? randomUUID();
  const record = {
    ...data,
    id,
    ...(options.createdAt !== false && !data.createdAt ? { createdAt: timestamp } : {}),
    ...(options.updatedAt ? { updatedAt: timestamp } : {}),
  };
  collection.set(id, record);
  return clone(record);
}

function updateMemoryRecord(collection, id, data, options = {}) {
  const existing = collection.get(id);
  if (!existing) return null;
  const next = {
    ...existing,
    ...data,
    ...(options.updatedAt ? { updatedAt: now() } : {}),
  };
  collection.set(id, next);
  return clone(next);
}

function userScope(user) {
  return user.role === "admin" ? {} : { userId: user.id };
}

function matchesUserScope(record, user) {
  return user.role === "admin" || record.userId === user.id;
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

async function ensureDatabase() {
  await connectDatabase();
}

export const userStore = {
  async upsertByEmail(email, data) {
    await ensureDatabase();

    if (isUsingMemoryDatabase()) {
      const existing = Array.from(memory.users.values()).find((user) => user.email === email);
      if (existing) return clone(existing);

      return createMemoryRecord(
        memory.users,
        {
          ...data,
          email,
          failedLoginAttempts: data.failedLoginAttempts ?? 0,
        },
        { updatedAt: true },
      );
    }

    const document = await User.findOneAndUpdate(
      { email },
      {
        $setOnInsert: {
          ...data,
          email,
        },
      },
      {
        new: true,
        setDefaultsOnInsert: true,
        upsert: true,
      },
    );
    return toRecord(document);
  },

  async deleteMany() {
    await ensureDatabase();
    if (isUsingMemoryDatabase()) {
      memory.users.clear();
      return;
    }
    await User.deleteMany({});
  },
};

export const diseaseStore = {
  async upsertBySlug(slug, data) {
    await ensureDatabase();

    if (isUsingMemoryDatabase()) {
      const existing = Array.from(memory.diseases.values()).find((disease) => disease.slug === slug);
      if (existing) return clone(existing);
      return createMemoryRecord(memory.diseases, { ...data, slug }, { updatedAt: true });
    }

    const document = await DiseaseInfo.findOneAndUpdate(
      { slug },
      { $setOnInsert: { ...data, slug } },
      { new: true, setDefaultsOnInsert: true, upsert: true },
    );
    return toRecord(document);
  },

  async findMany(filters = {}) {
    await ensureDatabase();

    if (isUsingMemoryDatabase()) {
      let records = Array.from(memory.diseases.values());

      if (filters.crop) {
        const crop = filters.crop.toLowerCase();
        records = records.filter((disease) => disease.crop.toLowerCase().includes(crop));
      }

      if (filters.severity) {
        records = records.filter((disease) => disease.severity === filters.severity);
      }

      if (filters.search) {
        const search = filters.search.toLowerCase();
        records = records.filter((disease) =>
          [disease.crop, disease.disease, disease.warningLevel].some((value) =>
            value.toLowerCase().includes(search),
          ),
        );
      }

      return records
        .toSorted((a, b) => `${a.crop} ${a.disease}`.localeCompare(`${b.crop} ${b.disease}`))
        .map(clone);
    }

    const query = {};

    if (filters.crop) {
      query.crop = { $regex: escapeRegExp(filters.crop), $options: "i" };
    }

    if (filters.severity) {
      query.severity = filters.severity;
    }

    if (filters.search) {
      const regex = { $regex: escapeRegExp(filters.search), $options: "i" };
      query.$or = [{ crop: regex }, { disease: regex }, { warningLevel: regex }];
    }

    const documents = await DiseaseInfo.find(query).sort({ crop: 1, disease: 1 });
    return documents.map(toRecord);
  },

  async findByIdOrSlug(idOrSlug) {
    await ensureDatabase();

    if (isUsingMemoryDatabase()) {
      const record =
        memory.diseases.get(idOrSlug) ??
        Array.from(memory.diseases.values()).find((disease) => disease.slug === idOrSlug);
      return clone(record);
    }

    const document = await DiseaseInfo.findOne({ $or: [{ _id: idOrSlug }, { slug: idOrSlug }] });
    return toRecord(document);
  },

  async create(data) {
    await ensureDatabase();

    if (isUsingMemoryDatabase()) {
      const duplicate = Array.from(memory.diseases.values()).some((disease) => disease.slug === data.slug);
      if (duplicate) {
        const error = new Error("Duplicate disease slug");
        error.code = 11000;
        throw error;
      }
      return createMemoryRecord(memory.diseases, data, { updatedAt: true });
    }

    const document = await DiseaseInfo.create(data);
    return toRecord(document);
  },

  async update(id, data) {
    await ensureDatabase();

    if (isUsingMemoryDatabase()) {
      return updateMemoryRecord(memory.diseases, id, data, { updatedAt: true });
    }

    const document = await DiseaseInfo.findByIdAndUpdate(id, data, { new: true });
    return toRecord(document);
  },

  async deleteById(id) {
    await ensureDatabase();

    if (isUsingMemoryDatabase()) {
      memory.diseases.delete(id);
      return;
    }

    await DiseaseInfo.findByIdAndDelete(id);
  },

  async deleteMany() {
    await ensureDatabase();
    if (isUsingMemoryDatabase()) {
      memory.diseases.clear();
      return;
    }
    await DiseaseInfo.deleteMany({});
  },
};

export const scanImageStore = {
  async create(data) {
    await ensureDatabase();

    const payload = {
      ...data,
      uploadedAt: data.uploadedAt ?? now(),
    };

    if (isUsingMemoryDatabase()) {
      return createMemoryRecord(memory.scanImages, payload, { createdAt: false });
    }

    const document = await ScanImage.create(payload);
    return toRecord(document);
  },

  async findById(id) {
    await ensureDatabase();

    if (isUsingMemoryDatabase()) {
      return clone(memory.scanImages.get(id));
    }

    return toRecord(await ScanImage.findById(id));
  },

  async findManyForUser(user) {
    await ensureDatabase();

    if (isUsingMemoryDatabase()) {
      return sortByDateDesc(
        Array.from(memory.scanImages.values()).filter((scan) => matchesUserScope(scan, user)),
        "uploadedAt",
      ).map(clone);
    }

    const documents = await ScanImage.find(userScope(user)).sort({ uploadedAt: -1 });
    return documents.map(toRecord);
  },

  async countForUser(user) {
    await ensureDatabase();

    if (isUsingMemoryDatabase()) {
      return Array.from(memory.scanImages.values()).filter((scan) => matchesUserScope(scan, user)).length;
    }

    return ScanImage.countDocuments(userScope(user));
  },

  async deleteById(id) {
    await ensureDatabase();

    if (isUsingMemoryDatabase()) {
      memory.scanImages.delete(id);
      for (const history of memory.predictionHistories.values()) {
        if (history.scanImageId === id) {
          history.scanImageId = null;
        }
      }
      return;
    }

    await Promise.all([
      ScanImage.findByIdAndDelete(id),
      PredictionHistory.updateMany({ scanImageId: id }, { $set: { scanImageId: null } }),
    ]);
  },

  async deleteMany() {
    await ensureDatabase();
    if (isUsingMemoryDatabase()) {
      memory.scanImages.clear();
      return;
    }
    await ScanImage.deleteMany({});
  },
};

export const predictionHistoryStore = {
  async create(data) {
    await ensureDatabase();

    const payload = {
      ...data,
      createdAt: data.createdAt ?? now(),
    };

    if (isUsingMemoryDatabase()) {
      return createMemoryRecord(memory.predictionHistories, payload, { createdAt: false });
    }

    return toRecord(await PredictionHistory.create(payload));
  },

  async findManyForUser(user, { take } = {}) {
    await ensureDatabase();

    if (isUsingMemoryDatabase()) {
      const records = sortByDateDesc(
        Array.from(memory.predictionHistories.values()).filter((history) => matchesUserScope(history, user)),
        "createdAt",
      );
      return (take ? records.slice(0, take) : records).map(clone);
    }

    let query = PredictionHistory.find(userScope(user)).sort({ createdAt: -1 });
    if (take) query = query.limit(take);
    const documents = await query;
    return documents.map(toRecord);
  },

  async findByScanIds(scanIds, { takePerScan } = {}) {
    await ensureDatabase();

    if (scanIds.length === 0) return [];

    if (isUsingMemoryDatabase()) {
      const records = sortByDateDesc(
        Array.from(memory.predictionHistories.values()).filter((history) => scanIds.includes(history.scanImageId)),
        "createdAt",
      );
      if (!takePerScan) return records.map(clone);

      const counts = new Map();
      return records
        .filter((history) => {
          const count = counts.get(history.scanImageId) ?? 0;
          if (count >= takePerScan) return false;
          counts.set(history.scanImageId, count + 1);
          return true;
        })
        .map(clone);
    }

    const documents = await PredictionHistory.find({ scanImageId: { $in: scanIds } }).sort({ createdAt: -1 });
    const records = documents.map(toRecord);
    if (!takePerScan) return records;

    const counts = new Map();
    return records.filter((history) => {
      const count = counts.get(history.scanImageId) ?? 0;
      if (count >= takePerScan) return false;
      counts.set(history.scanImageId, count + 1);
      return true;
    });
  },

  async countForUser(user, extra = {}) {
    await ensureDatabase();

    if (isUsingMemoryDatabase()) {
      return Array.from(memory.predictionHistories.values()).filter(
        (history) => matchesUserScope(history, user) && Object.entries(extra).every(([key, value]) => history[key] === value),
      ).length;
    }

    return PredictionHistory.countDocuments({ ...userScope(user), ...extra });
  },

  async count() {
    await ensureDatabase();
    if (isUsingMemoryDatabase()) {
      return memory.predictionHistories.size;
    }
    return PredictionHistory.countDocuments({});
  },

  async findMany() {
    await ensureDatabase();
    if (isUsingMemoryDatabase()) {
      return sortByDateDesc(Array.from(memory.predictionHistories.values()), "createdAt").map(clone);
    }
    return (await PredictionHistory.find({}).sort({ createdAt: -1 })).map(toRecord);
  },

  async deleteMany() {
    await ensureDatabase();
    if (isUsingMemoryDatabase()) {
      memory.predictionHistories.clear();
      return;
    }
    await PredictionHistory.deleteMany({});
  },
};

export const aiUsageLogStore = {
  async create(data) {
    await ensureDatabase();
    if (isUsingMemoryDatabase()) {
      return createMemoryRecord(memory.aiUsageLogs, { ...data, createdAt: data.createdAt ?? now() }, { createdAt: false });
    }
    return toRecord(await AiUsageLog.create(data));
  },

  async deleteMany() {
    await ensureDatabase();
    if (isUsingMemoryDatabase()) {
      memory.aiUsageLogs.clear();
      return;
    }
    await AiUsageLog.deleteMany({});
  },
};

export const auditLogStore = {
  async create(data) {
    await ensureDatabase();
    if (isUsingMemoryDatabase()) {
      return createMemoryRecord(memory.auditLogs, { ...data, createdAt: data.createdAt ?? now() }, { createdAt: false });
    }
    return toRecord(await AuditLog.create(data));
  },

  async deleteMany() {
    await ensureDatabase();
    if (isUsingMemoryDatabase()) {
      memory.auditLogs.clear();
      return;
    }
    await AuditLog.deleteMany({});
  },
};

export async function initializeUsefulDataStore() {
  await ensureDatabase();

  if (isUsingMemoryDatabase()) {
    return;
  }

  await Promise.all(mongoModels.map((model) => model.syncIndexes()));
}

export async function resetUsefulDataStore() {
  await Promise.all([
    aiUsageLogStore.deleteMany(),
    auditLogStore.deleteMany(),
    predictionHistoryStore.deleteMany(),
    scanImageStore.deleteMany(),
    diseaseStore.deleteMany(),
    userStore.deleteMany(),
  ]);
}

export async function attachScanImagesToHistory(histories) {
  const scanIds = [...new Set(histories.map((history) => history.scanImageId).filter(Boolean))];
  if (scanIds.length === 0) {
    return histories.map((history) => ({ ...history, scanImage: null }));
  }

  const scans = await Promise.all(scanIds.map((id) => scanImageStore.findById(id)));
  const scanById = new Map(scans.filter(Boolean).map((scan) => [scan.id, scan]));

  return histories.map((history) => ({
    ...history,
    scanImage: history.scanImageId ? scanById.get(history.scanImageId) ?? null : null,
  }));
}

