import { app } from "./app.js";
import { env } from "./config/env.js";
import { connectDatabase, disconnectDatabase, isUsingMemoryDatabase } from "./config/database.js";
import { seedDefaultDiseases } from "./services/diseaseService.js";

let server;

async function start() {
  await connectDatabase();

  if (isUsingMemoryDatabase()) {
    const diseases = await seedDefaultDiseases();
    console.log(`Loaded ${diseases.length} default disease records in memory store`);
  }

  server = app.listen(env.PORT, () => {
    console.log(`LeafScan AI backend running on port ${env.PORT}`);
  });
}

async function shutdown(signal) {
  console.log(`${signal} received. Shutting down backend.`);

  if (!server) {
    await disconnectDatabase();
    process.exit(0);
  }

  server.close(async () => {
    await disconnectDatabase();
    process.exit(0);
  });
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

start().catch(async (error) => {
  console.error("Backend startup failed");
  console.error(error instanceof Error ? error.message : String(error));
  await disconnectDatabase();
  process.exit(1);
});
