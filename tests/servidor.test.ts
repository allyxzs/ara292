import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import type { AddressInfo } from "node:net";
import { criarServidor } from "../src/servidor.ts";
import { ENTRADA_DEMO } from "../src/demo.ts";

let servidor: Server;
let base = "";
before(async () => {
  servidor = criarServidor();
  await new Promise<void>((r) => servidor.listen(0, "127.0.0.1", r));
  base = `http://127.0.0.1:${(servidor.address() as AddressInfo).port}`;
});
after(() => servidor.close());

test("GET /api/health", async () => {
  const r = await fetch(`${base}/api/health`);
  assert.deepEqual(await r.json(), { ok: true, agente: "ara292", porta: 2920 });
});

test("GET /api/demo e página", async () => {
  const a = await (await fetch(`${base}/api/demo`)).json();
  assert.equal(a.scoreSeguranca, 95);
  const html = await (await fetch(`${base}/`)).text();
  assert.ok(html.includes("Encontros Presenciais"));
  assert.ok(html.includes("Checklist de segurança"));
});

test("POST /api/analisar e erro 400", async () => {
  const ok = await fetch(`${base}/api/analisar`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify(ENTRADA_DEMO),
  });
  assert.equal(ok.status, 200);
  assert.equal((await ok.json()).confirmados, 6);
  const ruim = await fetch(`${base}/api/analisar`, {
    method: "POST", headers: { "content-type": "application/json" },
    body: JSON.stringify({ titulo: "" }),
  });
  assert.equal(ruim.status, 400);
});
