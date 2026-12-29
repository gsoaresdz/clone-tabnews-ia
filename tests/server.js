import { spawn } from "node:child_process";
import { once } from "node:events";
import { createRequire } from "node:module";
import { createServer } from "node:net";
import { setTimeout as sleep } from "node:timers/promises";

const STARTUP_TIMEOUT = 30_000;
const nextBin = createRequire(import.meta.url).resolve("next/dist/bin/next");

// Usa uma porta livre para não testar, por engano, outro servidor já aberto.
async function getFreePort() {
  const server = createServer().listen(0, "127.0.0.1");
  await once(server, "listening");
  const { port } = server.address();
  server.close();
  await once(server, "close");
  return port;
}

const hasExited = (child) =>
  child.exitCode !== null || child.signalCode !== null;

async function waitUntilReady(child, url) {
  const deadline = Date.now() + STARTUP_TIMEOUT;

  while (Date.now() < deadline) {
    if (hasExited(child)) {
      throw new Error("O servidor encerrou antes de ficar pronto.");
    }

    try {
      // Qualquer resposta serve: o status é verificado pelos testes.
      await fetch(url, { signal: AbortSignal.timeout(5000) });
      return;
    } catch {
      await sleep(100);
    }
  }

  throw new Error(`O servidor não respondeu em ${STARTUP_TIMEOUT}ms.`);
}

async function stop(child) {
  if (hasExited(child)) return;

  const exited = once(child, "exit");
  const forceKill = setTimeout(() => child.kill("SIGKILL"), 5000);
  child.kill("SIGTERM");
  await exited;
  clearTimeout(forceKill);
}

export default async function setup({ provide }) {
  // O `next start` não lê o .env.development, então as credenciais do banco
  // são carregadas aqui e herdadas pelo servidor.
  process.loadEnvFile(".env.development");

  const port = await getFreePort();
  const baseUrl = `http://127.0.0.1:${port}`;

  // Executa o Next.js direto pelo Node, sem npm no meio, para que o sinal de
  // encerramento chegue ao próprio servidor.
  const child = spawn(
    process.execPath,
    [nextBin, "start", "--hostname", "127.0.0.1", "--port", String(port)],
    { stdio: ["ignore", "ignore", "inherit"] },
  );

  try {
    await waitUntilReady(child, baseUrl);
  } catch (error) {
    await stop(child);
    throw error;
  }

  provide("baseUrl", baseUrl);

  return () => stop(child);
}
