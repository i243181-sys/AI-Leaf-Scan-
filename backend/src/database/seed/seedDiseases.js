import { disconnectDatabase } from "../../config/database.js";
import { seedDefaultDiseases } from "../../services/diseaseService.js";

seedDefaultDiseases()
  .then((diseases) => {
    console.log(`Seeded ${diseases.length} disease records`);
  })
  .catch((error) => {
    console.error("Disease seed failed");
    console.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  })
  .finally(async () => {
    await disconnectDatabase();
  });
