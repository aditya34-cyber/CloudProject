import { createLogger, format, transports } from "winston";

const { combine, timestamp, errors, json, colorize, printf } = format;

const dev = printf(({ level, message, timestamp: ts, stack }) =>
  `${ts} [${level}] ${stack || message}`,
);

export const logger = createLogger({
  level: process.env.LOG_LEVEL ?? "info",
  format: combine(timestamp(), errors({ stack: true }), json()),
  transports: [
    new transports.Console({
      format: process.env.NODE_ENV === "production"
        ? combine(timestamp(), json())
        : combine(colorize(), timestamp({ format: "HH:mm:ss" }), dev),
    }),
  ],
});
