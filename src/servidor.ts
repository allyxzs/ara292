import { createServer, type Server } from "node:http";
import { analisar, type EntradaEncontro } from "./nucleo.ts";
import { demo } from "./demo.ts";
import { paginaHtml } from "./pagina.ts";

export const PORTA = 2920;

export function criarServidor(): Server {
  return createServer((req, res) => {
    const url = new URL(req.url ?? "/", "http://127.0.0.1");
    const json = (status: number, corpo: unknown) => {
      res.writeHead(status, { "content-type": "application/json; charset=utf-8" });
      res.end(JSON.stringify(corpo));
    };
    if (req.method === "GET" && url.pathname === "/") {
      res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
      res.end(paginaHtml());
    } else if (req.method === "GET" && url.pathname === "/api/health") {
      json(200, { ok: true, agente: "ara292", porta: PORTA });
    } else if (req.method === "GET" && url.pathname === "/api/demo") {
      json(200, demo());
    } else if (req.method === "POST" && url.pathname === "/api/analisar") {
      let corpo = "";
      req.on("data", (c) => { corpo += c; if (corpo.length > 1_000_000) req.destroy(); });
      req.on("end", () => {
        try {
          json(200, analisar(JSON.parse(corpo) as EntradaEncontro));
        } catch (e) {
          json(400, { erro: e instanceof Error ? e.message : "entrada inválida" });
        }
      });
    } else {
      json(404, { erro: "rota não encontrada" });
    }
  });
}

export function servir(): void {
  criarServidor().listen(PORTA, "127.0.0.1", () => {
    console.log(`ARA 292 · Encontros Presenciais em http://127.0.0.1:${PORTA}`);
  });
}
