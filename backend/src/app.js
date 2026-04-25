import express from "express";
import cors from "cors";
import morgan from "morgan";
import helmet from "helmet";

import healthRoutes from "./routes/healthRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";
import { notFound, errorHandler } from "./middleware/errorMiddleware.js";
import { env } from "./config/env.js";

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(morgan("dev"));
  app.use(express.json());

  app.use(
    cors({
      origin: env.clientUrl === "*" ? "*" : env.clientUrl,
      credentials: true
    })
  );

  app.get("/", (req, res) => res.json({ ok: true }));
  app.use("/health", healthRoutes);
  app.use("/auth", authRoutes);
  app.use("/tasks", taskRoutes);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}