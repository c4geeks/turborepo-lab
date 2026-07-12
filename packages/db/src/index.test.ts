import test from "node:test";
import assert from "node:assert/strict";
import { createDb } from "./index.js";

test("insert, claim, and complete a job", () => {
  const db = createDb();
  const job = db.insertJob("email.send", { to: "ops@example.com" });
  assert.equal(job.status, "queued");

  const claimed = db.claimNextJob();
  assert.ok(claimed);
  assert.equal(claimed.id, job.id);
  assert.equal(claimed.status, "processing");

  db.completeJob(claimed.id);
  assert.deepEqual(db.stats(), {
    queued: 0,
    processing: 0,
    done: 1,
    total: 1,
  });
});

test("claimNextJob returns undefined on an empty queue", () => {
  const db = createDb();
  assert.equal(db.claimNextJob(), undefined);
});
