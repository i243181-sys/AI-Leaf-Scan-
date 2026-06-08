import mongoose from "mongoose";
import { env } from "./env.js";

const isMemoryUri = env.MONGODB_URI.startsWith("memory://");
let connected = false;

export function isUsingMemoryDatabase() {
  return isMemoryUri;
}

export async function connectDatabase() {
  if (connected) {
    return;
  }

  if (isMemoryUri) {
    connected = true;
    return;
  }

  await mongoose.connect(env.MONGODB_URI, {
    dbName: env.MONGODB_DB_NAME,
    serverSelectionTimeoutMS: 10000,
  });
  connected = true;
}

export async function disconnectDatabase() {
  if (!connected) {
    return;
  }

  if (!isMemoryUri) {
    await mongoose.disconnect();
  }

  connected = false;
}

