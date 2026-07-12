import { randomUUID } from "node:crypto";

export type JobStatus = "queued" | "processing" | "done";

export interface Job {
  id: string;
  type: string;
  payload: Record<string, unknown>;
  status: JobStatus;
  createdAt: string;
}

export interface QueueStats {
  queued: number;
  processing: number;
  done: number;
  total: number;
}

/**
 * In-memory job store standing in for a real database.
 * The interface is intentionally shaped like a thin repository layer
 * so it can be swapped for PostgreSQL later without touching the apps.
 */
export class Db {
  private jobs = new Map<string, Job>();

  insertJob(type: string, payload: Record<string, unknown> = {}): Job {
    const job: Job = {
      id: randomUUID(),
      type,
      payload,
      status: "queued",
      createdAt: new Date().toISOString(),
    };
    this.jobs.set(job.id, job);
    return job;
  }

  claimNextJob(): Job | undefined {
    for (const job of this.jobs.values()) {
      if (job.status === "queued") {
        job.status = "processing";
        return job;
      }
    }
    return undefined;
  }

  completeJob(id: string): void {
    const job = this.jobs.get(id);
    if (!job) throw new Error(`job not found: ${id}`);
    job.status = "done";
  }

  stats(): QueueStats {
    const stats: QueueStats = { queued: 0, processing: 0, done: 0, total: 0 };
    for (const job of this.jobs.values()) {
      stats[job.status] += 1;
      stats.total += 1;
    }
    return stats;
  }
}

export function createDb(): Db {
  return new Db();
}
