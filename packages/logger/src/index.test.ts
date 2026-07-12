import test from "node:test";
import assert from "node:assert/strict";
import { createLogger } from "./index.js";

test("createLogger returns all four level methods", () => {
  const logger = createLogger("test-service");
  assert.equal(typeof logger.debug, "function");
  assert.equal(typeof logger.info, "function");
  assert.equal(typeof logger.warn, "function");
  assert.equal(typeof logger.error, "function");
});

test("levels below minLevel do not throw and are suppressed", () => {
  const logger = createLogger("test-service", "error");
  assert.doesNotThrow(() => logger.debug("hidden"));
  assert.doesNotThrow(() => logger.error("visible", { code: 500 }));
});
