import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import { appConfig } from "./config/env.js";
import ticketRoutes from "./routes/tickets.js";

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distPath = path.resolve(__dirname, "../dist");

app.use(
  cors({
    origin:
      appConfig.clientOrigin === "*" ? true : appConfig.clientOrigin,
  })
);
app.use(express.json());

app.use("/api/tickets", ticketRoutes);

app.use("/api", (_, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use(express.static(distPath));

app.get("/{*splat}", (_, res) => {
  res.sendFile(path.join(distPath, "index.html"));
});

app.listen(appConfig.port, () => {
  console.log(`Support API running on http://localhost:${appConfig.port}`);
});
