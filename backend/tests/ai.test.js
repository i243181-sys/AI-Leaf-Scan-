import request from "supertest";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { resetDatabase, setupTestApp } from "./helpers.js";

let app;
let db;
let env;
const originalFetch = global.fetch;

beforeEach(async () => {
  ({ app, db } = await setupTestApp());
  ({ env } = await import("../src/config/env.js"));
  env.ROBOFLOW_API_KEY = undefined;
  env.ROBOFLOW_API_URL = "https://serverless.roboflow.com";
  env.ROBOFLOW_MODEL_ID = "rice-leaf-disease-detection-oadkt/1";
  env.ROBOFLOW_CONFIDENCE = 40;
  env.ROBOFLOW_OVERLAP = 30;
  await resetDatabase(db);
});

afterEach(() => {
  env.ROBOFLOW_API_KEY = undefined;
  global.fetch = originalFetch;
  vi.restoreAllMocks();
});

describe("AI placeholder routes", () => {
  it("returns model status without training details", async () => {
    const response = await request(app).get("/api/v1/model/status");

    expect(response.status).toBe(200);
    expect(response.body.data.trained).toBe(false);
    expect(response.body.data.status).toBe("not_trained");
  });

  it("returns 501 for prediction before training", async () => {
    const response = await request(app)
      .post("/api/v1/predict")
      .send({ cropHint: "Rice" });

    expect(response.status).toBe(501);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toContain("AI model training has not been completed yet");

    const historyCount = await db.predictionHistoryStore.count();
    expect(historyCount).toBe(1);
  });

  it("runs Roboflow inference when configured and stores prediction history", async () => {
    env.ROBOFLOW_API_KEY = "test-key";
    global.fetch = vi.fn(async () =>
      new Response(
        JSON.stringify({
          image: { width: 640, height: 480 },
          predictions: [
            {
              x: 120,
              y: 140,
              width: 80,
              height: 60,
              class: "Leaf-blast",
              confidence: 0.82,
            },
          ],
        }),
        {
          status: 200,
          headers: { "Content-Type": "application/json" },
        },
      ),
    );

    const uploadResponse = await request(app)
      .post("/api/v1/scans/upload")
      .attach("image", Buffer.from("fake-image-bytes"), {
        filename: "rice.png",
        contentType: "image/png",
      });

    const scanImageId = uploadResponse.body.data.scanImage.id;
    const predictResponse = await request(app).post("/api/v1/predict").send({ scanImageId });

    expect(predictResponse.status).toBe(200);
    expect(predictResponse.body.data.prediction.crop).toBe("Rice");
    expect(predictResponse.body.data.prediction.disease).toBe("Leaf Blast");
    expect(predictResponse.body.data.prediction.confidence).toBe(82);
    expect(predictResponse.body.data.prediction.detections[0].className).toBe("Leaf-blast");
    expect(predictResponse.body.data.prediction.productRecommendationNote).toContain("fungicide");
    expect(predictResponse.body.data.prediction.productRecommendationSource).toBe(
      "https://www.bayer.com/en/pk/pakistan-products",
    );
    expect(predictResponse.body.data.prediction.productRecommendations[0].name).toBe("NATIVO 75% WG");

    const requestUrl = new URL(global.fetch.mock.calls[0][0]);
    expect(requestUrl.origin).toBe("https://serverless.roboflow.com");
    expect(requestUrl.pathname).toBe("/rice-leaf-disease-detection-oadkt/1");
    expect(requestUrl.searchParams.get("api_key")).toBe("test-key");

    const history = await db.predictionHistoryStore.findMany();
    expect(history).toHaveLength(1);
    expect(history[0].status).toBe("completed");
    expect(history[0].crop).toBe("Rice");
    expect(history[0].disease).toBe("Leaf Blast");
  });
});
