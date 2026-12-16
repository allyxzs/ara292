// ARA 292 — Encontros Presenciais: núcleo de planejamento e segurança.
// Tudo local e determinístico: nenhum dado sai da máquina.

export interface Participante {
  nome: string;
  distanciaKm: number;
  confirmou: boolean;
  contato?: string;
}

export interface LocalEncontro {
  nome: string;
  tipo: string;
  publico: boolean;
  movimentado: boolean;
  pertoTransporte: boolean;
}

export interface Seguranca {
  avisouAlguem: boolean;
  pontoReferencia: boolean;
  horarioDiurno: boolean;
  saidaCombinada: boolean;
}

export interface EntradaEncontro {
  titulo: string;
  comunidade: string;
  dataHora: string; // "2026-12-20T15:00"
  duracaoMin: number;
  local: LocalEncontro;
  participantes: Participante[];
  seguranca: Seguranca;
  token?: string;
}

export interface ItemSeguranca {
  rotulo: string;
  pontos: number;
  maximo: number;
  ok: boolean;
}

export interface AnaliseEncontro {
  titulo: string;
  comunidade: string;
  dataHora: string;
  convidados: number;
  confirmados: number;
  taxaConfirmacao: number; // 0–100
  distanciaMediaKm: number;
  distanciaMaxKm: number;
  scoreSeguranca: number; // 0–100
  nivelSeguranca: "alto" | "médio" | "baixo";
  itensSeguranca: ItemSeguranca[];
  riscos: string[];
  recomendacoes: string[];
  roteiro: { hora: string; etapa: string }[];
  participantes: { nome: string; distanciaKm: number; confirmou: boolean; contato: string }[];
  tokenMascarado: string | null;
}

export function mascararContato(contato: string | undefined): string {
  if (!contato) return "—";
  const c = contato.trim();
  if (c.includes("@")) {
    const [usuario, dominio] = c.split("@");
    return `${usuario.slice(0, 1)}***@${dominio}`;
  }
  const digitos = c.replace(/\D/g, "");
  if (digitos.length >= 4) return `***${digitos.slice(-4)}`;
  return "***";
}

export function mascararSegredo(segredo: string | undefined): string | null {
  if (!segredo) return null;
  if (segredo.length <= 4) return "****";
  return `${segredo.slice(0, 2)}****${segredo.slice(-2)}`;
}

const PESOS: { chave: string; rotulo: string; pontos: number; risco: string; dica: string }[] = [
  { chave: "publico", rotulo: "Local público", pontos: 25, risco: "Local não é público", dica: "Escolha um local público para o primeiro encontro (café, praça, biblioteca)." },
  { chave: "avisouAlguem", rotulo: "Alguém de confiança avisado", pontos: 20, risco: "Ninguém de confiança foi avisado", dica: "Avise alguém de confiança: onde, com quem e até que horas." },
  { chave: "movimentado", rotulo: "Local movimentado", pontos: 15, risco: "Local pouco movimentado", dica: "Prefira um ponto com movimento de pessoas no horário marcado." },
  { chave: "horarioDiurno", rotulo: "Horário diurno", pontos: 15, risco: "Horário noturno no primeiro encontro", dica: "Marque o primeiro encontro durante o dia." },
  { chave: "pontoReferencia", rotulo: "Ponto de referência combinado", pontos: 10, risco: "Sem ponto de referência combinado", dica: "Combine um ponto de referência fácil de achar (entrada, balcão, placa)." },
  { chave: "pertoTransporte", rotulo: "Perto de transporte público", pontos: 10, risco: "Longe de transporte público", dica: "Um local perto de metrô/ônibus facilita a chegada e a saída de todos." },
  { chave: "saidaCombinada", rotulo: "Saída/check-in combinados", pontos: 5, risco: "Sem check-in de saída combinado", dica: "Combine um check-in ao sair (mensagem para o grupo ou para quem foi avisado)." },
];

function horaMais(dataHora: string, minutos: number): string {
  const base = new Date(dataHora);
  const d = new Date(base.getTime() + minutos * 60000);
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  return `${hh}:${mm}`;
}

export function validar(e: EntradaEncontro): string[] {
  const erros: string[] = [];
  if (!e.titulo?.trim()) erros.push("titulo é obrigatório");
  if (!e.dataHora || Number.isNaN(Date.parse(e.dataHora))) erros.push("dataHora inválida (use AAAA-MM-DDTHH:MM)");
  if (!Number.isFinite(e.duracaoMin) || e.duracaoMin <= 0) erros.push("duracaoMin deve ser positivo");
  if (!Array.isArray(e.participantes) || e.participantes.length === 0) erros.push("participantes não pode ser vazio");
  for (const p of e.participantes ?? []) {
    if (!p.nome?.trim()) erros.push("participante sem nome");
    if (!Number.isFinite(p.distanciaKm) || p.distanciaKm < 0) erros.push(`distanciaKm inválida para ${p.nome}`);
  }
  if (!e.local?.nome?.trim()) erros.push("local.nome é obrigatório");
  return erros;
}

export function analisar(e: EntradaEncontro): AnaliseEncontro {
  const erros = validar(e);
  if (erros.length) throw new Error(erros.join("; "));

  const confirmados = e.participantes.filter((p) => p.confirmou);
  const convidados = e.participantes.length;
  const taxa = Math.round((confirmados.length / convidados) * 100);
  const distancias = confirmados.map((p) => p.distanciaKm);
  const media = distancias.length
    ? Math.round((distancias.reduce((a, b) => a + b, 0) / distancias.length) * 10) / 10
    : 0;
  const maxima = distancias.length ? Math.max(...distancias) : 0;

  const valores: Record<string, boolean> = {
    publico: e.local.publico,
    movimentado: e.local.movimentado,
    pertoTransporte: e.local.pertoTransporte,
    avisouAlguem: e.seguranca.avisouAlguem,
    pontoReferencia: e.seguranca.pontoReferencia,
    horarioDiurno: e.seguranca.horarioDiurno,
    saidaCombinada: e.seguranca.saidaCombinada,
  };
  const itens: ItemSeguranca[] = PESOS.map((p) => ({
    rotulo: p.rotulo,
    pontos: valores[p.chave] ? p.pontos : 0,
    maximo: p.pontos,
    ok: Boolean(valores[p.chave]),
  }));
  const score = itens.reduce((a, i) => a + i.pontos, 0);
  const riscos = PESOS.filter((p) => !valores[p.chave]).map((p) => p.risco);
  const recomendacoes = PESOS.filter((p) => !valores[p.chave]).map((p) => p.dica);
  if (maxima > 25) recomendacoes.push(`Quem vem de mais longe percorre ${maxima} km: considere um ponto mais central ou ajuda com o trajeto.`);
  if (taxa < 50) recomendacoes.push("Menos da metade confirmou: reforce o convite e confirme o ponto de encontro no grupo.");
  if (confirmados.length < 3) recomendacoes.push("Poucos confirmados: encontro em grupo é mais seguro e mais leve para o primeiro contato.");

  const roteiro = [
    { hora: horaMais(e.dataHora, -30), etapa: "Chegada de quem organiza; conferir o ponto de referência" },
    { hora: horaMais(e.dataHora, 0), etapa: `Início em ${e.local.nome} (${e.local.tipo})` },
    { hora: horaMais(e.dataHora, Math.floor(e.duracaoMin / 2)), etapa: "Pausa e foto do grupo (só com consentimento de todos)" },
    { hora: horaMais(e.dataHora, e.duracaoMin), etapa: "Encerramento combinado" },
    { hora: horaMais(e.dataHora, e.duracaoMin + 15), etapa: "Check-in de saída no grupo / para quem foi avisado" },
  ];

  return {
    titulo: e.titulo,
    comunidade: e.comunidade,
    dataHora: e.dataHora,
    convidados,
    confirmados: confirmados.length,
    taxaConfirmacao: taxa,
    distanciaMediaKm: media,
    distanciaMaxKm: maxima,
    scoreSeguranca: score,
    nivelSeguranca: score >= 80 ? "alto" : score >= 55 ? "médio" : "baixo",
    itensSeguranca: itens,
    riscos,
    recomendacoes,
    roteiro,
    participantes: e.participantes.map((p) => ({
      nome: p.nome,
      distanciaKm: p.distanciaKm,
      confirmou: p.confirmou,
      contato: mascararContato(p.contato),
    })),
    tokenMascarado: mascararSegredo(e.token),
  };
}
