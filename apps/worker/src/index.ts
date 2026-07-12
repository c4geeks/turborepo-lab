import { createDb } from "@repo/db";
import { createLogger } from "@repo/logger";

const logger = createLogger("worker");
const db = createDb();

// Seed a few demo jobs so the worker has something to chew on.
for (const type of ["email.send", "report.generate", "cache.warm"]) {
  db.insertJob(type);
}

logger.info("worker started", { pending: db.stats().queued });

const timer = setInterval(() => {
  const job = db.claimNextJob();
  if (!job) {
    logger.info("queue drained, shutting down", { processed: db.stats().done });
    clearInterval(timer);
    return;
  }
  logger.info("processing job", { id: job.id, type: job.type });
  db.completeJob(job.id);
}, 500);
