// Página web: rota do online ao presencial (laranja/preto, vidro escuro).
export function paginaHtml(): string {
  return `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 292 · Encontros Presenciais</title>
<style>
:root{--bg:#0d0906;--card:rgba(255,150,60,.07);--linha:rgba(255,160,80,.22);--txt:#fff4e6;--mut:#c9a582;--lar:#ff7a1a;--lar2:#ffb347}
*{box-sizing:border-box}body{margin:0;background:radial-gradient(900px 500px at 85% -10%,rgba(255,122,26,.28),transparent),var(--bg);color:var(--txt);font-family:system-ui,sans-serif;padding:28px}
header{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap}
h1{font-size:34px;margin:0}h1 span{background:linear-gradient(90deg,var(--lar),var(--lar2));-webkit-background-clip:text;background-clip:text;color:transparent}
.pilulas{display:flex;gap:8px}.pilulas b{border:1px solid var(--linha);border-radius:999px;padding:7px 14px;font-size:13px;color:var(--mut)}.pilulas b.on{background:linear-gradient(90deg,var(--lar),var(--lar2));color:#1a0e02;border:0}
.rota{display:flex;align-items:center;gap:0;margin:30px 0;flex-wrap:wrap}
.passo{background:var(--card);border:1px solid var(--linha);border-radius:18px;padding:14px 18px;backdrop-filter:blur(8px)}
.passo small{display:block;color:var(--mut);text-transform:uppercase;letter-spacing:.08em;font-size:11px}
.seta{color:var(--lar);font-size:22px;padding:0 10px}
.grade{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px}
.cartao{background:var(--card);border:1px solid var(--linha);border-radius:22px;padding:20px;backdrop-filter:blur(8px)}
.numero{font-size:52px;font-weight:800;line-height:1;color:var(--lar2)}
.rotulo{color:var(--mut);font-size:13px;text-transform:uppercase;letter-spacing:.08em}
label.item{display:flex;justify-content:space-between;gap:10px;padding:9px 0;border-bottom:1px dashed var(--linha);cursor:pointer}
.barra{height:14px;background:#2a1a0e;border-radius:999px;overflow:hidden;margin-top:10px}
.barra i{display:block;height:100%;background:linear-gradient(90deg,var(--lar),var(--lar2));border-radius:999px;transition:width .3s}
li{margin:6px 0;color:#f0ddc8}footer{color:var(--mut);margin-top:26px;font-size:13px}
</style></head><body>
<header><h1>ARA 292 · <span>Encontros Presenciais</span></h1>
<nav class="pilulas"><b class="on">Rota</b><b>Segurança</b><b>Roteiro</b></nav></header>
<p id="sub" style="color:var(--mut)"></p>
<section class="rota" id="rota"></section>
<section class="grade">
 <article class="cartao"><div class="rotulo">Confirmados</div><div class="numero" id="confirmados">–</div><p id="taxa"></p></article>
 <article class="cartao"><div class="rotulo">Segurança do 1º encontro</div><div class="numero" id="score">–</div>
  <div class="barra"><i id="barraScore"></i></div><p id="nivel"></p></article>
 <article class="cartao"><div class="rotulo">Distância média</div><div class="numero" id="dist">–</div><p id="distMax"></p></article>
</section>
<section class="grade" style="margin-top:16px">
 <article class="cartao"><h2>Checklist de segurança</h2><p style="color:var(--mut)">Marque e desmarque: o placar recalcula na hora, só no seu navegador.</p><div id="checklist"></div></article>
 <article class="cartao"><h2>Roteiro do dia</h2><ul id="roteiro"></ul><h2>Recomendações</h2><ul id="dicas"></ul></article>
</section>
<footer>Local e privado: roda só em 127.0.0.1:2920, sem rede externa. Contatos e tokens aparecem sempre mascarados.</footer>
<script>
fetch('/api/demo').then(r=>r.json()).then(a=>{
 document.getElementById('sub').textContent=a.titulo+' · '+a.comunidade;
 const passos=[['Online','grupo e conversa'],['Combinado','local público e ponto de referência'],['Presencial','encontro em grupo'],['Depois','check-in de saída']];
 document.getElementById('rota').innerHTML=passos.map((p,i)=>(i?'<span class="seta">→</span>':'')+'<div class="passo"><small>'+p[0]+'</small>'+p[1]+'</div>').join('');
 document.getElementById('confirmados').textContent=a.confirmados+'/'+a.convidados;
 document.getElementById('taxa').textContent=a.taxaConfirmacao+'% de confirmação';
 document.getElementById('dist').textContent=a.distanciaMediaKm+' km';
 document.getElementById('distMax').textContent='maior trajeto: '+a.distanciaMaxKm+' km';
 document.getElementById('roteiro').innerHTML=a.roteiro.map(r=>'<li><b>'+r.hora+'</b> — '+r.etapa+'</li>').join('');
 document.getElementById('dicas').innerHTML=(a.recomendacoes.length?a.recomendacoes:['Tudo certo: bom encontro!']).map(d=>'<li>'+d+'</li>').join('');
 const cl=document.getElementById('checklist');
 cl.innerHTML=a.itensSeguranca.map((i,idx)=>'<label class="item"><span>'+i.rotulo+' <small>('+i.maximo+' pts)</small></span><input type="checkbox" data-i="'+idx+'" '+(i.ok?'checked':'')+'></label>').join('');
 const recalc=()=>{let s=0;cl.querySelectorAll('input').forEach(c=>{if(c.checked)s+=a.itensSeguranca[+c.dataset.i].maximo});
  document.getElementById('score').textContent=s+'/100';
  document.getElementById('barraScore').style.width=s+'%';
  document.getElementById('nivel').textContent='nível '+(s>=80?'alto':s>=55?'médio':'baixo')+' — local público, grupo e alguém avisado são o trio essencial';};
 cl.addEventListener('change',recalc);recalc();
});
</script></body></html>`;
}
