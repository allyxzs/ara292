import { readFileSync } from "node:fs";
import { analisar, type EntradaEncontro } from "./nucleo.ts";
import { demo, textoDemo } from "./demo.ts";
import { graficoSvg } from "./grafico.ts";
import { servir } from "./servidor.ts";

const cmd = process.argv[2] ?? "ajuda";
if (cmd === "--version" || cmd === "versao") {
  console.log("ara292 1.0.0");
} else if (cmd === "demo") {
  console.log(textoDemo(demo()));
} else if (cmd === "analisar") {
  const arquivo = process.argv[3];
  if (!arquivo) { console.error("uso: ara292 analisar <arquivo.json>"); process.exit(2); }
  const entrada = JSON.parse(readFileSync(arquivo, "utf-8")) as EntradaEncontro;
  console.log(textoDemo(analisar(entrada)));
} else if (cmd === "grafico") {
  process.stdout.write(graficoSvg());
} else if (cmd === "serve") {
  servir();
} else {
  console.log("ARA 292 · Encontros Presenciais\nuso: ara292 <demo|analisar arquivo.json|grafico|serve|--version>");
}
