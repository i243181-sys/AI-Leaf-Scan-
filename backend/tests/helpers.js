let cached;

export async function setupTestApp() {
  if (cached) {
    return cached;
  }

  process.env.NODE_ENV = "test";
  process.env.PORT = "5001";
  process.env.MONGODB_URI = "memory://leafscan-test";
  process.env.ALLOWED_ORIGIN = "http://localhost:3000";
  process.env.UPLOAD_DIR = "uploads";
  process.env.MAX_IMAGE_SIZE_MB = "1";
  process.env.MAX_DOCUMENT_SIZE_MB = "1";
  process.env.ROBOFLOW_API_KEY = "";

  const [{ app }, usefulDataStore] = await Promise.all([
    import("../src/app.js"),
    import("../src/repositories/usefulDataStore.js"),
  ]);

  cached = {
    app,
    db: usefulDataStore,
  };

  return cached;
}

export async function resetDatabase(db) {
  await db.resetUsefulDataStore();
}

