import test from "node:test";
import assert from "node:assert/strict";
import { buildApp } from "./app.js";

test("GET /healthz returns ok", async () => {
  const app = buildApp();
  const res = await app.inject({ method: "GET", url: "/healthz" });
  assert.equal(res.statusCode, 200);
  assert.equal(res.json().status, "ok");
  await app.close();
});

test("POST /jobs queues a job and stats reflect it", async () => {
  const app = buildApp();
  const created = await app.inject({
    method: "POST",
    url: "/jobs",
    payload: { type: "report.generate", payload: { month: "2026-07" } },
  });
  assert.equal(created.statusCode, 201);
  assert.equal(created.json().status, "queued");

  const stats = await app.inject({ method: "GET", url: "/jobs/stats" });
  assert.equal(stats.json().queued, 1);
  await app.close();
});

test("POST /jobs without a type is rejected", async () => {
  const app = buildApp();
  const res = await app.inject({ method: "POST", url: "/jobs", payload: {} });
  assert.equal(res.statusCode, 400);
  await app.close();
});
