import request from "supertest";
import { beforeEach, describe, expect, it } from "vitest";
import { resetDatabase, setupTestApp } from "./helpers.js";

let app;
let db;

beforeEach(async () => {
  ({ app, db } = await setupTestApp());
  await resetDatabase(db);
});

describe("security controls", () => {
  it("returns 400 for invalid input", async () => {
    const response = await request(app)
      .post("/api/v1/predict")
      .send({});

    expect(response.status).toBe(400);
    expect(response.body.message).toBe("Validation failed");
  });

  it("rejects unknown CORS origins", async () => {
    const response = await request(app)
      .get("/api/v1/health")
      .set("Origin", "https://evil.example");

    expect(response.status).toBe(403);
    expect(response.body.message).toBe("CORS origin not allowed");
  });

  it("applies upload rate limiting", async () => {
    const attempts = [];

    for (let index = 0; index < 6; index += 1) {
      attempts.push(
        await request(app)
          .post("/api/v1/scans/upload")
          .set("X-Forwarded-For", "203.0.113.99"),
      );
    }

    expect(attempts.at(-1).status).toBe(429);
    expect(attempts.at(-1).body.message).toBe("Too many requests. Please try again later.");
  });
});
