import assert from "node:assert/strict";
import { once } from "node:events";
import { after, before, test } from "node:test";
import app from "../src/app.js";
import { connectDatabase } from "../src/config/database.js";

let server: ReturnType<typeof app.listen>;
let baseUrl: string;

before(async () => {
  server = app.listen(0);
  await once(server, "listening");

  const address = server.address();
  if (!address || typeof address === "string") {
    throw new Error("Could not determine the test server address");
  }
  baseUrl = `http://127.0.0.1:${address.port}`;
});

after(async () => {
  if (!server) return;

  await new Promise<void>((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
});

test("health endpoint reports API and database state", async () => {
  const response = await fetch(`${baseUrl}/api/health`);

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    status: "ok",
    service: "smart-campus-api",
    database: "disconnected",
  });
});

test("database connection requires a MongoDB URI", async () => {
  const originalUri = process.env.MONGODB_URI;
  delete process.env.MONGODB_URI;

  try {
    await assert.rejects(connectDatabase(), /MONGODB_URI is required/);
  } finally {
    if (originalUri === undefined) {
      delete process.env.MONGODB_URI;
    } else {
      process.env.MONGODB_URI = originalUri;
    }
  }
});

test("demo profile endpoint returns the sample student", async () => {
  const response = await fetch(`${baseUrl}/api/users/demo`);
  const payload = (await response.json()) as {
    user: { id: string; email: string };
  };

  assert.equal(response.status, 200);
  assert.equal(payload.user.id, "demo");
  assert.equal(payload.user.email, "taylor.morgan@example.edu");
});

test("user creation rejects an incomplete request", async () => {
  const response = await fetch(`${baseUrl}/api/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "student@example.edu" }),
  });

  assert.equal(response.status, 400);
  assert.equal((await response.json()).error, "Invalid user payload");
});

test("user updates reject invalid fields before database access", async () => {
  const response = await fetch(`${baseUrl}/api/users/507f1f77bcf86cd799439011`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ role: "Visitor" }),
  });

  assert.equal(response.status, 400);
  assert.equal((await response.json()).error, "Invalid user payload");
});

test("invalid MongoDB IDs return a client error", async () => {
  const response = await fetch(`${baseUrl}/api/users/not-an-object-id`);

  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), { error: "Invalid ID format" });
});
