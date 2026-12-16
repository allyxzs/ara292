# ARA 292 · Encontros Presenciais

![Demo do ARA 292](assets/demo.gif)

<img src="assets/logo.svg" width="84" alt="Logo do ARA 292">

**Do online ao presencial, com segurança no primeiro encontro.**

O ARA 292 transforma conexões online em encontros reais: você descreve o
encontro (comunidade, local, participantes, distâncias e o checklist de
segurança) e ele devolve confirmações, distâncias, um **score de segurança do
primeiro encontro** (0–100), riscos, recomendações práticas e o roteiro do dia.
Tudo local e privado: roda só em `127.0.0.1:2920`, sem rede externa, sem CDN,
sem telemetria, só biblioteca padrão do Node (TypeScript com type stripping).

![Print da interface](assets/print.png)

![Gráfico da demo](assets/grafico.svg)

## O que ele faz

- **Confirmações e distâncias**: quantos confirmaram, taxa, distância média e
  maior trajeto de quem vem.
- **Segurança do primeiro encontro**: score ponderado — local público (25),
  alguém de confiança avisado (20), local movimentado (15), horário diurno
  (15), ponto de referência (10), perto de transporte (10) e check-in de
  saída (5) — com riscos e recomendações para cada item faltante.
- **Roteiro do dia**: chegada de quem organiza, início, pausa, encerramento e
  check-in de saída, calculados da data/hora e da duração.
- **Privacidade**: contatos e tokens da entrada aparecem sempre mascarados
  (`m***@exemplo.org`, `***1234`, `co****92`); nada é enviado para fora.

> Ressalva honesta: o score é um checklist de boas práticas, não uma garantia
> de segurança. O trio essencial continua sendo local público, encontro em
> grupo e alguém de confiança avisado — e a decisão final é sempre sua.

## Exemplo conferido (demo determinística)

```console
$ ./bin/ara292 demo
ARA 292 · Encontros Presenciais — Clube de leitura — primeiro encontro presencial
Comunidade: Leitores do Bairro (grupo online) · 2026-12-20 às 15:00
Confirmados: 6/8 (75%) · distância média 6.2 km · maior trajeto 12 km
Segurança do primeiro encontro: 95/100 (nível alto)
  ✓ Local público (25/25)
  ✓ Alguém de confiança avisado (20/20)
  ✓ Local movimentado (15/15)
  ✓ Horário diurno (15/15)
  ✓ Ponto de referência combinado (10/10)
  ✓ Perto de transporte público (10/10)
  ✗ Saída/check-in combinados (0/5)
Riscos: Sem check-in de saída combinado
  → Combine um check-in ao sair (mensagem para o grupo ou para quem foi avisado).
Roteiro:
  14:30  Chegada de quem organiza; conferir o ponto de referência
  15:00  Início em Café da Praça Central (café)
  16:00  Pausa e foto do grupo (só com consentimento de todos)
  17:00  Encerramento combinado
  17:15  Check-in de saída no grupo / para quem foi avisado
```

## Como rodar

Requer Node 22+ (type stripping nativo), zero dependências.

```bash
./bin/ara292 demo                          # demo determinística offline
./bin/ara292 analisar exemplo/encontro.json
./bin/ara292 grafico > assets/grafico.svg  # SVG determinístico
./bin/ara292 serve                         # http://127.0.0.1:2920
make check                                 # testes + diff do gráfico
```

## API JSON (local)

- `GET /api/health` → `{"ok":true,"agente":"ara292","porta":2920}`
- `GET /api/demo` → análise da demo
- `POST /api/analisar` → corpo no formato de `exemplo/encontro.json`

## Testes

`node --test tests/*.test.ts` — núcleo (score, riscos, roteiro, mascaramento),
grafico determinístico e servidor (health/demo/POST/página).

## Privacidade e licença

Local/privado por desenho: nenhum dado sai da máquina; comunicação externa não
existe aqui — convites e mensagens são responsabilidade sua, nos seus canais.
Licença MIT — Copyright (c) 2026 allyxzs.
