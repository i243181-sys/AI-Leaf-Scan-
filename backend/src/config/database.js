import mongoose from "mongoose";
import { env } from "./env.js";

let usingMemoryDatabase = env.MONGODB_URI.startsWith("memory://");
let connected = false;

export function isUsingMemoryDatabase() {
  return usingMemoryDatabase;
}

function isLocalMongoUri(uri) {
  try {
    const { hostname } = new URL(uri);
    return ["127.0.0.1", "localhost", "::1"].includes(hostname);
  } catch {
    return false;
  }
}

function isConnectionFailure(error) {
  const message = error instanceof Error ? error.message : String(error);

  return (
    error?.name === "MongooseServerSelectionError" ||
    /ECONNREFUSED|EPERM|ETIMEDOUT|ENOTFOUND|server selection/i.test(message)
  );
}

function shouldUseMemoryFallback(error) {
  return !env.isProduction && isLocalMongoUri(env.MONGODB_URI) && isConnectionFailure(error);
}

function connectionOptions() {
  return {
    ...(env.MONGODB_DB_NAME ? { dbName: env.MONGODB_DB_NAME } : {}),
    serverSelectionTimeoutMS: 10000,
  };
}

export async function connectDatabase() {
  if (connected) {
    return;
  }

  if (usingMemoryDatabase) {
    connected = true;
    return;
  }

  try {
    await mongoose.connect(env.MONGODB_URI, connectionOptions());
  } catch (error) {
    if (!shouldUseMemoryFallback(error)) {
      throw error;
    }

    usingMemoryDatabase = true;
    console.warn(
      "Local MongoDB is unavailable; using the in-memory development store. Data will reset when the backend restarts.",
    );
  }

  connected = true;
}

export async function disconnectDatabase() {
  if (!connected) {
    return;
  }

  if (!usingMemoryDatabase) {
    await mongoose.disconnect();
  }

  connected = false;
}
