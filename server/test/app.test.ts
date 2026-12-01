import assert from "node:assert/strict";
import { once } from "node:events";
import { after, before, test } from "node:test";
import app from "../src/app.js";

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

test("health endpoint reports the API as ready", async () => {
  const response = await fetch(`${baseUrl}/api/health`);

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), {
    status: "ok",
    service: "smart-campus-api",
  });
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

test("unknown profile IDs return not found", async () => {
  const response = await fetch(`${baseUrl}/api/users/missing`);

  assert.equal(response.status, 404);
  assert.deepEqual(await response.json(), { error: "User not found" });
});
