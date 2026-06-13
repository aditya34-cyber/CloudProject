import mongoose from "mongoose";
import { logger } from "./logger";

export async function connectDB(uri: string) {
  mongoose.set("strictQuery", true);
  await mongoose.connect(uri, { autoIndex: true });
  logger.info("✅ MongoDB connected");
}

export async function disconnectDB() {
  await mongoose.disconnect();
  logger.warn("MongoDB disconnected");
}
