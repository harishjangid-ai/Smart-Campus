import app from "./app.js";
import { connectDatabase } from "./config/database.js";

const port = Number(process.env.PORT ?? 4000);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error("PORT must be an integer between 1 and 65535");
}

async function startServer(): Promise<void> {
  await connectDatabase();
  app.listen(port, () => {
    console.log(`Smart Campus API listening on http://localhost:${port}`);
  });
}

void startServer().catch((error: unknown) => {
  console.error("Failed to start Smart Campus API:", error);
  process.exitCode = 1;
});