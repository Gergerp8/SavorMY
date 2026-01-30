import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { env } from "./env.js";
import { aiRouter } from "./routes/ai.js";
import { demoRouter } from "./routes/demo.js";
import { agentRouter } from "./routes/agent.js";
import { storageRouter } from "./routes/storage.js";
import { notFound, errorHandler } from "./middleware/error.js";

export function createServer() {
  const app = express();

  app.use(cors({ origin: env.CORS_ORIGIN === "*" ? true : env.CORS_ORIGIN }));
  app.use(helmet());
  app.use(express.json({ limit: "10mb" }));
  app.use(morgan("dev"));

  app.get("/health", (_req, res) => res.json({ ok: true }));

  app.use("/ai", aiRouter);
  app.use("/demo", demoRouter);
  app.use("/agent", agentRouter);
  app.use("/storage", storageRouter);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
