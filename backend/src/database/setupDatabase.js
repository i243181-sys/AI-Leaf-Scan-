import { disconnectDatabase, isUsingMemoryDatabase } from "../config/database.js";
import { initializeUsefulDataStore } from "../repositories/usefulDataStore.js";

initializeUsefulDataStore()
  .then(() => {
    if (isUsingMemoryDatabase()) {
      console.log("In-memory useful-data store is ready; MongoDB indexes were skipped");
      return;
    }

    console.log("MongoDB useful-data indexes are ready");
  })
  .catch((error) => {
    console.error("MongoDB setup failed");
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  })
  .finally(async () => {
    await disconnectDatabase();
  });
