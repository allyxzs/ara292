import { analisar, type AnaliseEncontro, type EntradaEncontro } from "./nucleo.ts";

// Demo determinística offline: dados fictícios fixos, data de referência fixa.
export const ENTRADA_DEMO: EntradaEncontro = {
  titulo: "Clube de leitura — primeiro encontro presencial",
  comunidade: "Leitores do Bairro (grupo online)",
  dataHora: "2026-12-20T15:00",
  duracaoMin: 120,
  local: {
    nome: "Café da Praça Central",
    tipo: "café",
    publico: true,
    movimentado: true,
    pertoTransporte: true,
  },
  participantes: [
    { nome: "Marina (organiza)", distanciaKm: 2.5, confirmou: true, contato: "marina@exemplo.org" },
    { nome: "Rafael", distanciaKm: 4.0, confirmou: true, contato: "+55 11 90000-1234" },
    { nome: "Beatriz", distanciaKm: 6.5, confirmou: true },
    { nome: "Tomás", distanciaKm: 9.0, confirmou: true },
    { nome: "Lúcia", distanciaKm: 3.0, confirmou: true },
    { nome: "André", distanciaKm: 12.0, confirmou: true },
    { nome: "Paula", distanciaKm: 5.0, confirmou: false },
    { nome: "Igor", distanciaKm: 7.5, confirmou: false },
  ],
  seguranca: {
    avisouAlguem: true,
    pontoReferencia: true,
    horarioDiurno: true,
    saidaCombinada: false,
  },
  token: "convite-secreto-demo-292",
};

export function demo(): AnaliseEncontro {
  return analisar(ENTRADA_DEMO);
}

export function textoDemo(a: AnaliseEncontro): string {
  const linhas: string[] = [];
  linhas.push(`ARA 292 · Encontros Presenciais — ${a.titulo}`);
  linhas.push(`Comunidade: ${a.comunidade} · ${a.dataHora.replace("T", " às ")}`);
  linhas.push(`Confirmados: ${a.confirmados}/${a.convidados} (${a.taxaConfirmacao}%) · distância média ${a.distanciaMediaKm} km · maior trajeto ${a.distanciaMaxKm} km`);
  linhas.push(`Segurança do primeiro encontro: ${a.scoreSeguranca}/100 (nível ${a.nivelSeguranca})`);
  for (const i of a.itensSeguranca) linhas.push(`  ${i.ok ? "✓" : "✗"} ${i.rotulo} (${i.pontos}/${i.maximo})`);
  if (a.riscos.length) linhas.push(`Riscos: ${a.riscos.join("; ")}`);
  for (const r of a.recomendacoes) linhas.push(`  → ${r}`);
  linhas.push("Roteiro:");
  for (const r of a.roteiro) linhas.push(`  ${r.hora}  ${r.etapa}`);
  linhas.push(`Contatos (mascarados): ${a.participantes.map((p) => `${p.nome} ${p.contato}`).join(" · ")}`);
  if (a.tokenMascarado) linhas.push(`Token do convite (mascarado): ${a.tokenMascarado}`);
  return linhas.join("\n");
}
