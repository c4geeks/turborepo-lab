import { createLogger } from "@repo/logger";
import { buildApp } from "./app.js";

const logger = createLogger("api");
const app = buildApp();
const port = Number(process.env.PORT ?? 3000);

app
  .listen({ port, host: "0.0.0.0" })
  .then(() => logger.info("api listening", { port }))
  .catch((err) => {
    logger.error("failed to start", { err: String(err) });
    process.exit(1);
  });
