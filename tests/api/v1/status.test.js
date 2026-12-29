import { expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

test("GET /api/v1/status retorna a data atual e o estado do banco", async () => {
  const before = Date.now();
  const response = await fetch(`${baseUrl}/api/v1/status`);
  const after = Date.now();

  expect(response.status).toBe(200);

  const body = await response.json();

  // A data precisa ser do momento da requisição, e não a do build.
  const updatedAt = new Date(body.updated_at);
  expect(updatedAt.toISOString()).toBe(body.updated_at);
  expect(updatedAt.getTime()).toBeGreaterThanOrEqual(before);
  expect(updatedAt.getTime()).toBeLessThanOrEqual(after);

  const { database } = body.dependencies;
  expect(database.version).toBe("19.0");
  expect(database.max_connections).toBe(100);
  expect(database.opened_connections).toBeTypeOf("number");
  // A própria consulta do status já ocupa uma conexão.
  expect(database.opened_connections).toBeGreaterThanOrEqual(1);
  expect(database.opened_connections).toBeLessThanOrEqual(100);
});

test("GET /api/v1/status responde à requisição", async () => {
  await fetch(`${baseUrl}/api/v1/status`);
});
