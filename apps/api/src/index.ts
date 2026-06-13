/**
 * CollabFlow API — entrypoint.
 * Wires config, logging, DB, HTTP server, and graceful shutdown.
 */
import "dotenv/config";
import { createServer } from "http";
import { env } from "./config/env";
import { connectDB, disconnectDB } from "./config/db";
import { logger } from "./config/logger";
import { buildApp } from "./app";

async function bootstrap() {
  await connectDB(env.MONGO_URI);
  const app = buildApp();
  const server = createServer(app);

  server.listen(env.PORT, () => {
    logger.info(`🚀 API ready on http://localhost:${env.PORT}`);
    logger.info(`📚 Swagger at  http://localhost:${env.PORT}/api/docs`);
  });

  const shutdown = async (sig: string) => {
    logger.warn(`${sig} received — shutting down`);
    server.close(async () => {
      await disconnectDB();
      process.exit(0);
    });
  };
  process.on("SIGINT", () => shutdown("SIGINT"));
  process.on("SIGTERM", () => shutdown("SIGTERM"));
}

bootstrap().catch((err) => {
  logger.error("Fatal bootstrap error", err);
  process.exit(1);
});
