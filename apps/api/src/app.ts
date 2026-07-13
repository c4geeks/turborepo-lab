import Fastify, { type FastifyInstance } from "fastify";
import { createDb } from "@repo/db";
import { createLogger } from "@repo/logger";

const logger = createLogger("api");

interface CreateJobBody {
  type: string;
  payload?: Record<string, unknown>;
}

export function buildApp(): FastifyInstance {
  const app = Fastify();
  const db = createDb();

  app.get("/healthz", async () => ({
    status: "ok",
    uptime: process.uptime(),
  }));

  app.post<{ Body: CreateJobBody }>("/jobs", async (request, reply) => {
    const { type, payload } = request.body;
    if (!type) {
      reply.code(400);
      return { error: "type is required" };
    }
    const job = db.insertJob(type, payload ?? {});
    logger.info("job queued", { id: job.id, type: job.type });
    reply.code(201);
    return job;
  });

  app.get("/jobs/stats", async () => db.stats());

  return app;
}

// CI cache demo: cold run marker
