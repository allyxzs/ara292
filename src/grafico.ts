import { demo } from "./demo.ts";

// Gráfico SVG determinístico gerado pelo próprio código (laranja/preto).
export function graficoSvg(): string {
  const a = demo();
  const proximidade = Math.max(0, Math.min(100, Math.round(100 - a.distanciaMediaKm * 6)));
  const barras: [string, number][] = [
    ["Segurança do encontro", a.scoreSeguranca],
    ["Taxa de confirmação", a.taxaConfirmacao],
    ["Proximidade média", proximidade],
  ];
  const W = 720, H = 300, x0 = 210, larguraMax = 430;
  let corpo = "";
  barras.forEach(([rotulo, valor], i) => {
    const y = 78 + i * 68;
    const w = Math.round((valor / 100) * larguraMax);
    corpo += `<text x="${x0 - 14}" y="${y + 22}" fill="#f5e9dc" font-size="15" text-anchor="end" font-family="sans-serif">${rotulo}</text>`;
    corpo += `<rect x="${x0}" y="${y}" width="${larguraMax}" height="30" rx="15" fill="#2a1a0e"/>`;
    corpo += `<rect x="${x0}" y="${y}" width="${w}" height="30" rx="15" fill="url(#g)"/>`;
    corpo += `<text x="${x0 + w + 12}" y="${y + 22}" fill="#ffb066" font-size="16" font-weight="bold" font-family="sans-serif">${valor}</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#ff7a1a"/><stop offset="1" stop-color="#ffb347"/></linearGradient></defs>
<rect width="${W}" height="${H}" rx="24" fill="#0d0906"/>
<text x="36" y="44" fill="#fff4e6" font-size="21" font-weight="bold" font-family="sans-serif">ARA 292 · Encontros Presenciais — demo</text>
${corpo}
<text x="36" y="${H - 22}" fill="#c9a582" font-size="13" font-family="sans-serif">${a.confirmados}/${a.convidados} confirmados · distância média ${a.distanciaMediaKm} km · nível de segurança ${a.nivelSeguranca}</text>
</svg>
`;
}
