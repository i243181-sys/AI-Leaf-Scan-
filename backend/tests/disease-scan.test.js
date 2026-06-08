import request from "supertest";
import { beforeEach, describe, expect, it } from "vitest";
import { resetDatabase, setupTestApp } from "./helpers.js";

let app;
let db;

beforeEach(async () => {
  ({ app, db } = await setupTestApp());
  await resetDatabase(db);
});

describe("disease catalog and scan routes", () => {
  it("browses seeded disease information", async () => {
    const { seedDefaultDiseases } = await import("../src/services/diseaseService.js");
    const diseases = await seedDefaultDiseases();

    expect(diseases.length).toBeGreaterThan(0);

    const listResponse = await request(app).get("/api/v1/diseases?search=rice");

    expect(listResponse.status).toBe(200);
    expect(listResponse.body.data.diseases.some((disease) => disease.crop === "Rice")).toBe(true);
    expect(Array.isArray(listResponse.body.data.diseases[0].symptoms)).toBe(true);
  });

  it("uploads a scan image, records prediction placeholder history, and returns dashboard stats", async () => {
    const uploadResponse = await request(app)
      .post("/api/v1/scans/upload")
      .attach("image", Buffer.from("fake-image-bytes"), {
        filename: "leaf.png",
        contentType: "image/png",
      });

    expect(uploadResponse.status).toBe(201);
    expect(uploadResponse.body.data.scanImage.storedFilename).not.toBe("leaf.png");

    const scanImageId = uploadResponse.body.data.scanImage.id;

    const predictResponse = await request(app)
      .post("/api/v1/predict")
      .send({ scanImageId, cropHint: "Rice" });

    expect(predictResponse.status).toBe(501);

    const historyResponse = await request(app).get("/api/v1/scans/history");

    expect(historyResponse.status).toBe(200);
    expect(historyResponse.body.data.history).toHaveLength(1);
    expect(historyResponse.body.data.history[0].status).toBe("not_trained");

    const dashboardResponse = await request(app).get("/api/v1/dashboard/me");

    expect(dashboardResponse.status).toBe(200);
    expect(dashboardResponse.body.data.summary.totalScanImages).toBe(1);
    expect(dashboardResponse.body.data.summary.notTrainedRequests).toBe(1);

    const deleteResponse = await request(app).delete(`/api/v1/scans/${scanImageId}`);

    expect(deleteResponse.status).toBe(200);
  });
});
