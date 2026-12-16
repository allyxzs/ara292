import { test } from "node:test";
import assert from "node:assert/strict";
import { analisar, mascararContato, mascararSegredo } from "../src/nucleo.ts";
import { demo, ENTRADA_DEMO } from "../src/demo.ts";
import { graficoSvg } from "../src/grafico.ts";

test("demo: confirmados, taxa e distâncias", () => {
  const a = demo();
  assert.equal(a.confirmados, 6);
  assert.equal(a.convidados, 8);
  assert.equal(a.taxaConfirmacao, 75);
  assert.equal(a.distanciaMaxKm, 12);
  assert.equal(a.distanciaMediaKm, 6.2);
});

test("demo: score de segurança soma os pesos", () => {
  const a = demo();
  assert.equal(a.scoreSeguranca, 95); // só falta o check-in de saída (5)
  assert.equal(a.nivelSeguranca, "alto");
  assert.deepEqual(a.riscos, ["Sem check-in de saída combinado"]);
});

test("local privado à noite derruba o score e gera riscos", () => {
  const e = structuredClone(ENTRADA_DEMO);
  e.local.publico = false; e.local.movimentado = false;
  e.seguranca.horarioDiurno = false; e.seguranca.avisouAlguem = false;
  const a = analisar(e);
  assert.equal(a.scoreSeguranca, 20);
  assert.equal(a.nivelSeguranca, "baixo");
  assert.ok(a.riscos.includes("Local não é público"));
  assert.ok(a.recomendacoes.some((r) => r.includes("local público")));
});

test("roteiro tem chegada, início, encerramento e check-in", () => {
  const a = demo();
  assert.equal(a.roteiro[0].hora, "14:30");
  assert.equal(a.roteiro[1].hora, "15:00");
  assert.equal(a.roteiro.at(-1)?.hora, "17:15");
});

test("contatos e token sempre mascarados", () => {
  assert.equal(mascararContato("marina@exemplo.org"), "m***@exemplo.org");
  assert.equal(mascararContato("+55 11 90000-1234"), "***1234");
  assert.equal(mascararSegredo("convite-secreto-demo-292"), "co****92");
  const a = demo();
  assert.ok(!JSON.stringify(a).includes("convite-secreto"));
  assert.ok(!JSON.stringify(a).includes("90000-1234"));
});

test("entrada inválida é rejeitada", () => {
  const e = structuredClone(ENTRADA_DEMO);
  e.participantes = [];
  assert.throws(() => analisar(e), /participantes/);
});

test("grafico é determinístico", () => {
  assert.equal(graficoSvg(), graficoSvg());
  assert.ok(graficoSvg().includes("Segurança do encontro"));
});
