import { expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

test("a home retorna 200 e mostra 'Em Construção'", async () => {
  const response = await fetch(baseUrl);

  expect(response.status).toBe(200);
  // Verifica o <h1>, pois o texto também aparece no <title>.
  expect(await response.text()).toMatch(/<h1[^>]*>Em Construção<\/h1>/);
});

test("um endereço que não existe retorna 404", async () => {
  const response = await fetch(`${baseUrl}/endereco-que-nao-existe`);

  expect(response.status).toBe(404);
});
