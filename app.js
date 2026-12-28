(function () {
'use strict';
const $ = (s, r) => (r || document).querySelector(s);
const tela = $('#tela'), abas = $('#abas'), camada = $('#camada');
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const C = window.CONFIG, D = window.DIAS, M = window.MOVS, S = window.SEMANAS;
const NOMES = {
  ob1: { t: 'Protocolo Barriga Chapada & Anti-Inchaço 7 Dias', sub: 'O plano dia a dia, só para a barriga', capa: 'capa-ob1' },
  ob2: { t: 'Combo Glúteos Firmes & Pele Firme (Zero Flacidez)', sub: 'Duas rotinas curtas, para depois dos seus 7 minutos', capa: 'capa-ob2' },
  ob3: { t: 'Acesso Vitalício + Protocolo Hormonal VIP', sub: 'Menopausa e sono profundo', capa: 'capa-ob3' }
};
const DORES = { joelho: ['Joelho', 'extensao'], lombar: ['Lombar', 'gato'], ombro: ['Ombro ou cervical', 'pescoco'] };

/* ---------- estado ---------- */
const params = new URLSearchParams(location.search);
let demo = params.get('demo') === '1';
try { if (demo) sessionStorage.setItem('pil21demo', '1'); else demo = sessionStorage.getItem('pil21demo') === '1'; } catch (e) {}
const CHAVE = demo ? 'pil21.demo' : 'pil21';
const novo = () => ({ v: 1, nome: '', email: '', dores: [], pronto: false, inicio: '', feitos: {}, voz: true, sono: {}, noites: {}, fav: [], compras: {}, ob1: {}, ob2: {}, ob3: {}, diario: {}, codigos: [] });
let E = novo();
try { E = Object.assign(novo(), JSON.parse(localStorage.getItem(CHAVE) || '{}')); } catch (e) {}
const salvar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(E)); } catch (e) {} };
const dia = (d) => { d = d || new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const antes = n => { const d = new Date(); d.setDate(d.getDate() - n); return dia(d); };
if (demo && !E.pronto) {
  Object.assign(E, { nome: 'Helena', email: 'demo', pronto: true, inicio: antes(5), dores: ['joelho'] });
  [1, 2, 3, 4].forEach((n, i) => { E.feitos[n] = { d: antes(5 - i), s: 'bem' }; });
  salvar();
}
const feitos = () => Object.keys(E.feitos).length;
const proximo = () => { for (let i = 1; i <= 30; i++) if (!E.feitos[i]) return i; return 30; };
const semanaDe = n => S.find(s => n >= s.de && n <= s.ate);

/* ---------- extras trancados ---------- */
const X = {};
const b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
async function abrirCodigo(codigo) {
  codigo = String(codigo).trim().toUpperCase().replace(/\s+/g, '');
  if (!codigo || !window.crypto || !crypto.subtle) return null;
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(codigo), 'PBKDF2', false, ['deriveKey']);
  for (const k of Object.keys(window.EXTRAS_TRANCADOS)) {
    if (X[k]) continue;
    const t = window.EXTRAS_TRANCADOS[k];
    try {
      const chave = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: b64(t.s), iterations: 120000, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
      const claro = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64(t.i) }, chave, b64(t.d));
      X[k] = JSON.parse(new TextDecoder().decode(claro));
      if (!E.codigos.includes(codigo)) { E.codigos.push(codigo); salvar(); }
      return k;
    } catch (e) {}
  }
  return null;
}

/* ---------- peças ---------- */
const I = {
  casa: '<path d="M4 11.5 12 4l8 7.5V20h-5.5v-5h-5v5H4z"/>',
  bonus: '<path d="M5 10h11v5a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5zM16 11h1.5a2.5 2.5 0 0 1 0 5H16M8 6.5c0-1.5 1.5-1.5 1.5-3M12 6.5c0-1.5 1.5-1.5 1.5-3"/>',
  extras: '<path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"/>',
  eu: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c1-4 4-6 7.5-6s6.500 2 7.500 6"/>',
  volta: '<path d="M14.500 5 8 12l6.500 7"/>', frente: '<path d="m9.500 5 6.500 7-6.500 7"/>',
  certo: '<path d="m5 12.500 4.500 4.500L19 7.500"/>', cadeado: '<rect x="5.500" y="10.500" width="13" height="9.500" rx="2"/><path d="M8.500 10.500V8a3.500 3.500 0 0 1 7 0v2.500"/>',
  play: '<path d="M8 5v14l11-7z" fill="currentColor"/>', pausa: '<path d="M8 5.500v13M16 5.500v13" stroke-width="4"/>',
  som: '<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>', mudo: '<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5"/>',
  troca: '<path d="M5 9h13l-3.500-3.500M19 15H6l3.500 3.500"/>', ajuda: '<path d="M4 5h16v11H11l-4 4v-4H4zM9.500 9a2.500 2.500 0 1 1 3 2.400V12.500"/>',
  ar: '<path d="M3 9h11a2.500 2.500 0 1 0-2.500-2.500M3 13h15a2.500 2.500 0 1 1-2.500 2.500M3 17h7"/>', busca: '<circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/>',
  coracao: '<path d="M12 19.500C5 15 4 11.500 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 2.500-1 6-8 10.500z"/>', alerta: '<path d="M12 4 3 19.500h18zM12 10v4.500M12 17v.2"/>'
};
const ic = (n, c) => `<svg class="ic ${c || ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
const img = (n, alt, c) => `<img src="img/${n}.webp" alt="${esc(alt || '')}" class="${c || ''}">`;
const tit = t => esc(t).replace(/Anti-(Inchaço|Cortisol)/g, '<span class="nq">$&</span>');
const quadro = (a, alt, c) => `<span class="quadro ${c || ''}" role="img" aria-label="${esc(alt)}" style="background-image:url(img/${a[0]}.webp);background-position:${a[1] % 2 ? 100 : 0}% ${a[1] > 1 ? 100 : 0}%"></span>`;
const mmss = s => { s = Math.max(0, Math.ceil(s)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
const topo = (titulo, volta) => `<header class="topo">${volta ? `<a class="volta" href="${volta}" aria-label="Voltar">${ic('volta')}</a>` : `<span class="marca">${ICONE}</span>`}<strong>${titulo}</strong><button class="ajuda" data-a="suporte">${ic('ajuda')}Ajuda</button></header>`;
const ICONE = '<svg viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="14" fill="#2F5D50"/><path d="M17 11v15h14M17 26v11M31 26v11M17 17.500h0" stroke="#FAF7F4" stroke-width="3.500" stroke-linecap="round" fill="none"/><circle cx="29" cy="15.500" r="4" fill="#D96B52"/></svg>';
const barra = (v, t) => `<div class="barra" role="progressbar" aria-valuemin="0" aria-valuemax="${t}" aria-valuenow="${v}"><i style="width:${v / t * 100}%"></i></div>`;
const marca = (lista, id, tit, sub, on) => `<button class="item ${on ? 'on' : ''}" data-a="marcar" data-l="${lista}" data-i="${id}" aria-pressed="${!!on}"><span class="caixa">${ic('certo')}</span><span><b>${tit}</b>${sub ? `<small>${sub}</small>` : ''}</span></button>`;
const alertaDor = m => E.dores.filter(d => m[d]).map(d => `<div class="alerta">${ic('alerta')}<p><b>${DORES[d][0]}:</b> ${m[d]}</p></div>`).join('');

/* ---------- telas ---------- */
const T = {};
T.home = () => {
  const n = proximo(), d = D[n - 1], f = feitos(), fim = f >= 30;
  const h = new Date().getHours(), oi = h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite';
  const feitoHoje = Object.values(E.feitos).some(x => x.d === dia());
  return topo('Pilates na Cadeira') + `<div class="corpo">
  <h1>${oi}${E.nome ? ', ' + esc(E.nome) : ''}</h1>
  <p class="lead">${fim ? 'Você completou os 30 dias. Repita o que quiser.' : feitoHoje ? 'Treino de hoje feito. Quer adiantar o próximo?' : f ? 'Sua cadeira está esperando. São 7 minutos.' : 'Seu primeiro treino leva 7 minutos. Só precisa da cadeira.'}</p>
  <a class="hoje" href="#/dia/${n}">${img(d.arte, M[d.arte].nome)}<div><span class="dn">Dia ${n}</span><h2>${d.t}</h2><p>${d.foco}, 7 minutos</p><span class="btn">${ic('play')}Começar</span></div></a>
  <div class="prog"><p><b>${f} de 30</b> dias feitos</p>${barra(f, 30)}</div>
  ${S.map(semana).join('')}</div>`;
};
const PASSO = [8, 44, 72, 44];
function semana(s) {
  const dias = []; for (let i = s.de; i <= s.ate; i++) dias.push(i);
  const H = 104, R = 40, prox = proximo();
  const p = dias.map((_, i) => [PASSO[i % 4] + R, i * H + H / 2]);
  const cam = q => q.map((c, i) => i ? `C${q[i - 1][0]} ${q[i - 1][1] + 52} ${c[0]} ${c[1] - 52} ${c[0]} ${c[1]}` : `M${c[0]} ${c[1]}`).join('');
  let ate = 0; while (ate < dias.length && E.feitos[dias[ate]]) ate++;
  const cheio = p.slice(0, Math.min(p.length, dias[ate] === prox ? ate + 1 : ate));
  return `<section class="sem"><h2>${s.n < 4 ? 'Semana ' + s.n + ': ' : ''}${s.nome}</h2><p>${s.frase}</p>
  <div class="cam" style="height:${dias.length * H}px"><svg width="180" height="${dias.length * H}" aria-hidden="true"><path d="${cam(p)}" class="c0"/>${cheio.length > 1 ? `<path d="${cam(cheio)}" class="c1"/>` : ''}</svg>
  ${dias.map((n, i) => { const d = D[n - 1], ok = E.feitos[n]; return `<a href="#/dia/${n}" class="no ${ok ? 'ok' : ''} ${n === prox && !ok ? 'agora' : ''}" style="top:${i * H}px;padding-left:${PASSO[i % 4]}px"><span class="bola">${img(d.arte, '')}${ok ? `<i>${ic('certo')}</i>` : ''}</span><span class="tx"><small>Dia ${n}${ok ? ', feito' : n === prox ? ', agora' : ''}</small><b>${d.t}</b></span></a>`; }).join('')}</div></section>`;
}
T.dia = n => {
  n = +n; const d = D[n - 1]; if (!d) return T.home();
  const tp = window.TEMPOS[d.seq.length], ok = E.feitos[n];
  return topo('Dia ' + n, '#/') + `<div class="corpo"><figure class="capa">${img(d.arte, M[d.arte].nome)}</figure>
  <h1>${d.t}</h1><p class="lead">${d.porque}</p>
  <a class="btn cheio" href="#/treino/dia/${n}">${ic('play')}Começar os 7 minutos</a>
  <h2 class="st">${d.seq.length} movimentos de hoje</h2>${lista(d.seq, tp)}
  <div class="dica"><b>Para hoje</b><p>${d.dica}</p></div>
  <button class="btn gigante ${ok ? 'feito' : ''}" data-a="concluir" data-n="${n}">${ok ? `Dia ${n} concluído ✓` : `Concluí o Dia ${n} ✓`}</button></div>`;
};
const lista = (seq, tp) => `<div class="movs">${seq.map((k, i) => { const m = M[k]; return `<details><summary>${img(k, '')}<span><b>${m.nome}</b><small>${tp[i]} segundos, ${m.foco.toLowerCase()}</small></span>${ic('frente', 'seta')}</summary><div class="det">${img(k, m.nome, 'grande')}${passos(m)}${alertaDor(m)}</div></details>`; }).join('')}</div>`;
const passos = m => `<ol>${m.passos.map(p => `<li>${p}</li>`).join('')}</ol><dl><div><dt>Respiração</dt><dd>${m.respira}</dd></div><div><dt>Postura</dt><dd>${m.postura}</dd></div><div><dt>Ritmo</dt><dd>${m.ritmo}</dd></div></dl>`;

T.bonus = () => topo('Seus bônus') + `<div class="corpo"><h1>Já são seus</h1><p class="lead">Três apoios para os dias entre um treino e outro.</p>
  <a class="cartao" href="#/bonus/cha">${img('cha', 'Xícara de chá e ervas')}<div><h2>${tit('Guia de Chás e Receitas Anti-Inchaço')}</h2><p>${window.RECEITAS.length} receitas com busca por ingrediente</p></div></a>
  <a class="cartao" href="#/bonus/sono">${img('sono', 'Mulher descansando à noite')}<div><h2>${tit('Ritual do Sono Hormonal e Anti-Cortisol')}</h2><p>Para antes de dormir: lista da noite e respiração guiada para desacelerar</p></div></a>
  <a class="cartao" href="#/bonus/express">${img('lateral', 'Inclinação lateral na cadeira')}<div><h2>Treino Express de 5 minutos</h2><p>3 sequências para dias corridos</p></div></a></div>`;
let filtro = { tipo: '', q: '' };
const semAcento = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const achadas = () => window.RECEITAS.filter(r => (!filtro.tipo || (filtro.tipo === 'fav' ? E.fav.includes(r.id) : r.tipo === filtro.tipo)) && semAcento(r.nome + ' ' + r.ing.join(' ') + ' ' + r.quando).includes(semAcento(filtro.q.trim())));
const cartoesRec = () => { const a = achadas(); return a.length ? a.map(r => `<a class="rec" href="#/receita/${r.id}">${quadro(r.arte, r.nome)}<span><b>${r.nome}</b><small>${r.quando}, ${r.min} min</small></span></a>`).join('') : `<div class="vazio">${img('cha', '')}<p>${filtro.tipo === 'fav' && !filtro.q ? 'Toque no coração de uma receita para guardar aqui.' : 'Nenhuma receita com esse ingrediente. Tente "limão" ou "ovos".'}</p></div>`; };
T.cha = () => topo('Chás e receitas', '#/bonus') + `<div class="corpo"><label class="busca">${ic('busca')}<input id="q" type="search" placeholder="O que você tem em casa?" value="${esc(filtro.q)}" aria-label="Buscar por ingrediente"></label>
  <div class="chips">${[['', 'Todas'], ['cha', 'Chás'], ['suco', 'Sucos e águas'], ['refeicao', 'Refeições'], ['fav', 'Favoritas']].map(([k, t]) => `<button data-a="tipo" data-t="${k}" class="${filtro.tipo === k ? 'on' : ''}" aria-pressed="${filtro.tipo === k}">${t}</button>`).join('')}</div>
  <div class="recs" id="recs">${cartoesRec()}</div><p class="nota">As receitas ajudam na hidratação e na digestão. Se você toma remédio de uso contínuo, está grávida ou amamentando, confirme com seu médico antes de usar chás todos os dias.</p></div>`;
T.receita = id => { const r = window.RECEITAS.find(x => x.id === id); if (!r) return T.cha(); const f = E.fav.includes(id);
  return topo('Receita', '#/bonus/cha') + `<div class="corpo"><figure class="capa">${quadro(r.arte, r.nome, 'grande')}</figure><div class="linha"><h1>${r.nome}</h1><button class="fav ${f ? 'on' : ''}" data-a="fav" data-i="${id}" aria-pressed="${f}" aria-label="Guardar nas favoritas">${ic('coracao')}</button></div><p class="lead">${r.quando}, pronta em ${r.min} minutos</p>
  <h2 class="st">Você vai precisar</h2><ul class="ing">${r.ing.map(i => `<li>${i}</li>`).join('')}</ul><h2 class="st">Como fazer</h2><ol class="modo">${r.modo.map(i => `<li>${i}</li>`).join('')}</ol><div class="dica"><b>Bom saber</b><p>${r.obs}</p></div></div>`; };
const respirador = (mins) => `<div class="resp" id="resp" data-min="${mins[0]}"><div class="orbe"><i></i><span id="rfase">Toque para começar</span></div><p class="rtempo" id="rtempo">${mmss(mins[0] * 60)}</p>
  ${mins.length > 1 ? `<div class="chips centro">${mins.map((m, i) => `<button data-a="rmin" data-m="${m}" class="${i ? '' : 'on'}">${m} min</button>`).join('')}</div>` : ''}<button class="btn" data-a="respirar" id="rbtn">${ic('play')}Começar a respirar</button></div>`;
T.sono = () => { const h = E.sono[dia()] || {}, n = window.SONO.lista.filter(x => h[x[0]]).length;
  return topo('Ritual do sono', '#/bonus') + `<div class="corpo"><figure class="capa">${img('sono', 'Mulher descansando à noite')}</figure><h1>Hora de desacelerar</h1><p class="lead">Soltar o ar mais devagar do que ele entra ajuda o corpo a sair do ritmo do dia.</p>${respirador([2, 5])}
  <h2 class="st">Lista desta noite</h2><p class="cont">${n} de ${window.SONO.lista.length}</p>${barra(n, window.SONO.lista.length)}<div class="itens">${window.SONO.lista.map(x => marca('sono', x[0], x[1], x[2], h[x[0]])).join('')}</div>
  <h2 class="st">7 noites para criar o ritual</h2><div class="itens">${window.SONO.noites.map((x, i) => marca('noites', i, x[0] + ': ' + x[1].toLowerCase(), x[2], E.noites[i])).join('')}</div><p class="nota">Dificuldade para dormir por mais de 3 semanas merece uma conversa com seu médico.</p></div>`; };
T.express = () => topo('Express de 5 minutos', '#/bonus') + `<div class="corpo"><h1>Dia corrido?</h1><p class="lead">Escolha um momento. Cinco minutos já contam.</p>${window.EXPRESS.map(e => `<a class="cartao" href="#/treino/express/${e.id}">${img(e.arte, M[e.arte].nome)}<div><small>${e.quando}</small><h2>${e.t}</h2><p>${e.porque}</p><span class="btn">${ic('play')}5 minutos</span></div></a>`).join('')}</div>`;

/* ---------- extras ---------- */
const VITALICIO = 'Vitalício quer dizer enquanto o aplicativo existir, sem nova cobrança.';
const DENTRO = {
  ob1: ['Uma sequência sentada de 5 minutos para cada dia', 'O que comer em cada dia, já pronto', 'O que beber em cada dia, com receita', 'Lista de compras para marcar no mercado', 'Tabela de trocas contra o inchaço'],
  ob2: ['Rotina 1: glúteos e coxas', 'Rotina 2: o braço que balança no tchau', '3 minutos por vez, em 4 semanas de progressão', 'Ritual de cuidado com a pele em 5 passos', 'Guia do prato que apoia a firmeza'],
  ob3: ['Seu acesso de 1 ano vira vitalício', 'Rotina para os dias de calorão', 'Rotina para acalmar a mente', 'Rotina para quando você acorda às 3 da manhã', 'Diário de sono, calorões, humor e energia', 'Plano de 4 semanas e lista para a consulta']
};
T.extras = () => topo('Extras') + `<div class="corpo"><h1>Vá mais fundo</h1><p class="lead">Módulos que se somam ao seu treino diário.</p>${Object.keys(NOMES).map(k => `<a class="modulo ${X[k] ? 'aberto' : ''}" href="#/extras/${k}">${img(NOMES[k].capa, NOMES[k].t)}<div><span class="selo">${X[k] ? ic('certo') + 'Liberado' : ic('cadeado') + C.precos[k]}</span><h2>${tit(NOMES[k].t)}</h2><p>${NOMES[k].sub}</p></div></a>`).join('')}<button class="btn vazado cheio" data-a="codigo">Já comprei, tenho o código</button></div>`;
const vitrine = k => topo('Extras', '#/extras') + `<div class="corpo"><figure class="capa trancada">${img(NOMES[k].capa, NOMES[k].t)}<span class="selo">${ic('cadeado')}Bloqueado</span></figure><h1>${tit(NOMES[k].t)}</h1><p class="lead">${NOMES[k].sub}</p><ul class="dentro">${DENTRO[k].map(x => `<li>${ic('certo')}${x}</li>`).join('')}</ul>${k === 'ob3' ? `<p class="nota">${VITALICIO}</p>` : ''}
  ${C.checkout[k] ? `<p class="preco">${C.precos[k]}<small>pagamento único</small></p><a class="btn cheio" href="${esc(C.checkout[k])}">Quero liberar agora</a><button class="btn vazado cheio" data-a="codigo">Já comprei, tenho o código</button>` : `<button class="btn cheio" data-a="codigo">${ic('cadeado')}Liberar com meu código</button><p class="nota">O código chega no e-mail da compra. Não achou? Toque em Ajuda, no alto da tela.</p>`}</div>`;
T.ob1 = () => { if (!X.ob1) return vitrine('ob1'); const o = X.ob1, f = o.dias.filter((_, i) => E.ob1['d' + i]).length;
  return topo('Barriga Chapada', '#/extras') + `<div class="corpo"><figure class="capa">${img('capa-ob1', '')}</figure><h1>7 dias anti-inchaço</h1><p class="lead">${o.intro}</p><p class="cont">${f} de 7 dias</p>${barra(f, 7)}
  <div class="cards7">${o.dias.map((d, i) => `<a href="#/extras/ob1/${i + 1}" class="c7 ${E.ob1['d' + i] ? 'ok' : ''}">${img(d.arte, '')}<span><small>Dia ${i + 1}</small><b>${d.t}</b></span>${E.ob1['d' + i] ? ic('certo') : ic('frente')}</a>`).join('')}</div>
  <h2 class="st">Lista de compras</h2>${o.compras.map(([g, l], a) => `<h3>${g}</h3><div class="itens dupla">${l.map((x, b) => marca('compras', a + '-' + b, x, '', E.compras[a + '-' + b])).join('')}</div>`).join('')}
  <h2 class="st">Trocas que aliviam</h2><div class="trocas">${o.trocas.map(x => `<p><s>${x[0]}</s><b>${x[1]}</b></p>`).join('')}</div><p class="nota">${o.aviso}</p></div>`; };
T.ob1dia = n => { const o = X.ob1; if (!o) return vitrine('ob1'); const d = o.dias[n - 1], r = window.RECEITAS.find(x => x.id === d.bebida), ref = ['Café da manhã', 'Almoço', 'Lanche', 'Jantar'];
  return topo('Dia ' + n + ' de 7', '#/extras/ob1') + `<div class="corpo"><figure class="capa">${img(d.arte, M[d.arte].nome)}</figure><h1>${d.t}</h1><p class="lead">${d.habito}</p><a class="btn cheio" href="#/treino/ob1/${n}">${ic('play')}Sequência de 5 minutos</a>
  <h2 class="st">Bebida do dia</h2><a class="rec larga" href="#/receita/${r.id}">${quadro(r.arte, r.nome)}<span><b>${r.nome}</b><small>${r.quando}, ${r.min} min</small></span></a>
  <h2 class="st">Cardápio</h2><div class="menu">${d.menu.map((x, i) => `<p><small>${ref[i]}</small>${x}</p>`).join('')}</div><h2 class="st">Movimentos</h2>${lista(d.seq, d.seq.map(() => 60))}
  <button class="btn gigante ${E.ob1['d' + (n - 1)] ? 'feito' : ''}" data-a="ob1feito" data-n="${n}">${E.ob1['d' + (n - 1)] ? `Dia ${n} concluído ✓` : `Concluí o Dia ${n} ✓`}</button></div>`; };
T.ob2 = () => { const o = X.ob2; if (!o) return vitrine('ob2');
  return topo('Glúteos e Pele Firme', '#/extras') + `<div class="corpo"><figure class="capa">${img('capa-ob2', '')}</figure><h1>3 minutos que somam</h1><p class="lead">${o.intro}</p>${o.trilhas.map((t, i) => `${i && o.trilhas[i - 1].grupo === t.grupo ? '' : `<h2 class="st">${t.grupo}</h2>`}<section class="trio"><div class="tt">${img(t.arte, '')}<h3>${t.t}</h3></div><div class="sems">${t.semanas.map((s, i) => { const id = t.id + i; return `<a href="#/treino/ob2/${t.id}-${i}" class="${E.ob2[id] ? 'ok' : ''}"><b>${s[0]}</b><small>${E.ob2[id] ? E.ob2[id] + (E.ob2[id] > 1 ? ' vezes' : ' vez') : '3 min'}</small></a>`; }).join('')}</div></section>`).join('')}
  <h2 class="st">Ritual da pele</h2><ol class="ritual">${o.pele.map(x => `<li><small>${x[0]}</small><b>${x[1]}</b><p>${x[2]}</p></li>`).join('')}</ol><h2 class="st">No prato</h2><div class="menu">${o.prato.map(x => `<p><b>${x[0]}</b>${x[1]}</p>`).join('')}</div><p class="nota">${o.aviso}</p></div>`; };
const DIARIO = { sono: ['Sono', ['Ruim', 'Mais ou menos', 'Bom']], calor: ['Calorões', ['Muitos', 'Poucos', 'Nenhum']], humor: ['Humor', ['Difícil', 'Oscilou', 'Leve']], energia: ['Energia', ['Baixa', 'Média', 'Alta']] };
T.ob3 = () => { const o = X.ob3; if (!o) return vitrine('ob3'); const h = E.diario[dia()] || {}, dd = [6, 5, 4, 3, 2, 1, 0].map(antes);
  return topo('Hormonal VIP', '#/extras') + `<div class="corpo"><figure class="capa">${img('capa-ob3', '')}<span class="selo">${ic('certo')}Acesso vitalício</span></figure><h1>Menopausa com apoio</h1><p class="lead">${o.intro}</p>
  ${o.rotinas.map(r => `<section class="rot"><h2 class="st">${r.t}</h2><p>${r.frase}</p>${r.respira ? respirador([3]) : ''}${r.seq ? `<a class="faixa" href="#/treino/ob3/${r.id}">${img(r.arte, '')}<span><b>${r.st}</b><small>5 minutos, na cadeira</small></span>${ic('play')}</a>` : ''}${r.calma.map(c => o.relaxamentos.find(x => x.id === c)).map(x => `<a class="faixa" href="#/calma/${x.id}">${img('sono', '')}<span><b>${x.t}</b><small>${x.min} minutos, com voz</small></span>${ic('play')}</a>`).join('')}</section>`).join('')}
  <h2 class="st">Como foi hoje?</h2><div class="diario">${Object.keys(DIARIO).map(k => `<div><b>${DIARIO[k][0]}</b><p>${DIARIO[k][1].map((x, i) => `<button data-a="diario" data-k="${k}" data-v="${i + 1}" class="${h[k] === i + 1 ? 'on' : ''}" aria-pressed="${h[k] === i + 1}">${x}</button>`).join('')}</p></div>`).join('')}</div>
  <h3>Seus últimos 7 dias</h3><div class="mapa">${Object.keys(DIARIO).map(k => `<p><span>${DIARIO[k][0]}</span>${dd.map(d => `<i class="n${(E.diario[d] || {})[k] || 0}" title="${d}"></i>`).join('')}</p>`).join('')}<p class="leg"><span></span><small>verde é bom, coral pede atenção</small></p></div>
  <h2 class="st">Plano de 4 semanas</h2>${o.semanas.map((s, i) => `<h3>Semana ${i + 1}: ${s.t.toLowerCase()}</h3><div class="itens">${s.itens.map((x, j) => marca('ob3', i + '-' + j, x, '', E.ob3[i + '-' + j])).join('')}</div>`).join('')}
  <h2 class="st">No prato desta fase</h2><div class="menu">${o.prato.map(x => `<p><b>${x[0]}</b>${x[1]}</p>`).join('')}</div><h2 class="st">Para levar à consulta</h2><ul class="ing">${o.consulta.map(x => `<li>${x}</li>`).join('')}</ul><p class="nota">${VITALICIO} ${o.aviso}</p></div>`; };

/* ---------- perfil ---------- */
T.eu = () => { const f = feitos(), mm = f * 7; const fim = E.inicio ? new Date(E.inicio + 'T12:00') : new Date(); fim.setFullYear(fim.getFullYear() + 1);
  return topo('Você') + `<div class="corpo"><h1>${E.nome ? esc(E.nome) : 'Seu caminho'}</h1><p class="lead">${X.ob3 ? 'Acesso vitalício liberado' : 'Acesso de 1 ano, até ' + fim.toLocaleDateString('pt-BR')}</p>
  <div class="nums"><p><b>${f}</b>${f === 1 ? 'dia feito' : 'dias feitos'}</p><p><b>${mm}</b>minutos para você</p></div>
  <div class="grade">${D.map((_, i) => `<a href="#/dia/${i + 1}" class="${E.feitos[i + 1] ? 'ok' : ''}" aria-label="Dia ${i + 1}${E.feitos[i + 1] ? ', feito' : ''}">${E.feitos[i + 1] ? ic('certo') : i + 1}</a>`).join('')}</div>
  <h2 class="st">Cuidados nas aulas</h2><p>Mostramos um aviso nos movimentos que pedem adaptação.</p>${dores()}
  <h2 class="st">Ajustes</h2><div class="itens">${marca('voz', 'voz', 'Voz guiada nos treinos', 'Fala o nome e a respiração de cada movimento', E.voz)}</div>
  <button class="linhabt" data-a="instalar"><b>Colocar na tela do celular</b><small>Abre como um aplicativo</small></button><button class="linhabt" data-a="passar"><b>Levar meu progresso para outro celular</b><small>Gera um link só seu</small></button><button class="linhabt" data-a="suporte"><b>Falar com o suporte</b><small>Resolvemos com você</small></button>
  <p class="nota">Pilates na Cadeira é um programa de condicionamento e bem-estar. Não substitui consulta. Pare se sentir dor forte, tontura ou falta de ar. Fale com seu médico antes de começar se fez cirurgia recente, está grávida ou tem problema no coração, osteoporose ou hérnia.</p></div>`; };
const dores = () => `<div class="dores">${Object.keys(DORES).map(k => `<button data-a="dor" data-d="${k}" class="${E.dores.includes(k) ? 'on' : ''}" aria-pressed="${E.dores.includes(k)}">${img(DORES[k][1], '')}<b>${DORES[k][0]}</b></button>`).join('')}<button data-a="dor" data-d="" class="${E.dores.length ? '' : 'on'}" aria-pressed="${!E.dores.length}">${img('levanta', '')}<b>Sem dores</b></button></div>`;

/* ---------- primeira vez ---------- */
let passo = 1;
T.inicio = () => { const pts = `<p class="pts" aria-label="Passo ${passo} de 3">${[1, 2, 3].map(i => `<i class="${i <= passo ? 'on' : ''}"></i>`).join('')}</p>`;
  if (passo === 1) return `<div class="ini"><figure>${img('capa-app', 'Mulher sorrindo fazendo Pilates em uma cadeira')}</figure><form class="corpo" data-f="entrar">${pts}<h1>Pilates na Cadeira</h1><p class="lead">7 minutos por dia, em casa, com a sua cadeira.</p><label>Seu e-mail da compra<input name="email" type="email" inputmode="email" autocomplete="email" required placeholder="nome@email.com" value="${esc(E.email)}"></label><label>Como quer ser chamada?<input name="nome" autocomplete="given-name" maxlength="24" placeholder="Seu primeiro nome" value="${esc(E.nome)}"></label><button class="btn cheio">Entrar</button></form></div>`;
  if (passo === 2) return `<div class="ini"><div class="corpo">${pts}<h1>Algum lugar dói?</h1><p class="lead">Pode marcar mais de um. As aulas vão avisar como adaptar.</p>${dores()}<button class="btn cheio" data-a="passo3">Continuar</button></div></div>`;
  return `<div class="ini"><div class="corpo">${pts}<h1>Pegue sua cadeira</h1><p class="lead">Firme, sem rodinhas e encostada na parede. Agora sente e respire com a bola por 30 segundos.</p>${respirador([0.5])}<p class="nota">Pare se sentir dor forte ou tontura. Fale com seu médico antes de começar se fez cirurgia recente, está grávida ou tem problema no coração.</p><button class="btn vazado cheio" data-a="pular" id="fimini">Pular e ver meus treinos</button></div></div>`; };

/* ---------- treino ---------- */
let P = null, relogio = 0, trava = null, audio = null;
function montarTreino(tipo, id) {
  let seq, tp, tit, volta;
  if (tipo === 'dia') { const d = D[id - 1]; seq = d.seq; tp = window.TEMPOS[seq.length]; tit = 'Dia ' + id; volta = '#/dia/' + id; }
  else if (tipo === 'express') { const e = window.EXPRESS.find(x => x.id === id); seq = e.seq; tp = e.tempos; tit = e.t; volta = '#/bonus/express'; }
  else if (tipo === 'ob1') { if (!X.ob1) return null; seq = X.ob1.dias[id - 1].seq; tp = seq.map(() => 60); tit = 'Barriga, dia ' + id; volta = '#/extras/ob1/' + id; }
  else if (tipo === 'ob3') { if (!X.ob3) return null; const r = X.ob3.rotinas.find(x => x.id === id); seq = r.seq; tp = seq.map(() => 60); tit = r.st; volta = '#/extras/ob3'; }
  else { if (!X.ob2) return null; const [t, s] = id.split('-'); const tr = X.ob2.trilhas.find(x => x.id === t); seq = tr.semanas[s][1]; tp = seq.map(() => 45); tit = tr.t; volta = '#/extras/ob2'; }
  return { tipo, id, tit, volta, it: seq.map((m, i) => ({ m, s: tp[i] })), i: 0, t: 0, on: false, fim: false, ult: 0 };
}
T.treino = (tipo, id) => { P = montarTreino(tipo, id); if (!P) return T.extras(); return `<div class="treino" id="treino"></div>`; };
const resta = () => P.it.slice(P.i).reduce((a, x) => a + x.s, 0) - P.t;
function pintar() {
  const x = P.it[P.i], m = M[x.m], cx = $('#treino'); if (!cx) return;
  if (P.fim) { cx.innerHTML = `<div class="tfim">${img('festa', 'Mulher comemorando ao lado da cadeira')}<h1>Você fez até o fim</h1><p class="lead">Beba um gole de água e respire. Depois, marque a sua vitória.</p><button class="btn gigante" data-a="fechar">${P.tipo === 'dia' ? `Concluí o Dia ${P.id} ✓` : 'Concluí ✓'}</button></div>`; return; }
  cx.innerHTML = `<header class="topo"><a class="volta" href="${P.volta}" aria-label="Sair do treino">${ic('volta')}</a><strong>${P.tit}</strong><button class="ajuda" data-a="voz" aria-pressed="${E.voz}">${ic(E.voz ? 'som' : 'mudo')}${E.voz ? 'Voz' : 'Mudo'}</button></header>
  <div class="segs">${P.it.map((y, i) => `<i style="flex:${y.s}"><b style="width:${i < P.i ? 100 : 0}%"></b></i>`).join('')}</div>
  <div class="palco ${P.on ? 'anda' : ''}">${img(m.ini, 'Posição inicial')}${img(x.m, m.nome, 'mov')}<span class="pil" id="pil"></span></div>
  <div class="painel"><p class="ord">Movimento ${P.i + 1} de ${P.it.length}</p><h1>${m.nome}</h1><p class="tempo" id="tempo" role="timer"></p>
  <div class="ctr"><button data-a="ant" aria-label="Movimento anterior" ${P.i ? '' : 'disabled'}>${ic('volta')}<small>Voltar</small></button><button data-a="play" class="pp" aria-label="${P.on ? 'Pausar' : 'Começar'}">${ic(P.on ? 'pausa' : 'play')}</button><button data-a="prox" aria-label="Próximo movimento">${ic('frente')}<small>Próximo</small></button></div>
  <p class="ar">${ic('ar')}${m.respira}</p>${alertaDor(m)}<button class="linhabt fina" data-a="trocar">${ic('troca')}<b>Trocar por ${M[m.troca].nome.toLowerCase()}</b></button><h2 class="st">Passo a passo</h2>${passos(m)}</div>`;
  tique(true);
}
function tique(so) {
  if (!P) return; const agora = performance.now();
  if (P.on && !so) { P.t += (agora - P.ult) / 1000; P.ult = agora;
    if (P.t >= P.it[P.i].s) { const sobra = P.t - P.it[P.i].s; sino(P.i === P.it.length - 1); if (P.i === P.it.length - 1) return acabar(); P.i++; P.t = Math.min(sobra, P.it[P.i].s - 1); falarMov(); pintar(); return; } }
  const el = $('#tempo'); if (!el) return; el.textContent = mmss(resta()); const x = P.it[P.i];
  $('#pil').textContent = Math.max(0, Math.ceil(x.s - P.t)) + ' s'; const b = document.querySelectorAll('.segs b')[P.i]; if (b) b.style.width = Math.min(100, P.t / x.s * 100) + '%';
}
function acabar() { parar(); P.fim = true; falar('Muito bem. Você fez até o fim.'); pintar(); window.scrollTo(0, 0); }
function tocar() { P.on = true; P.ult = performance.now(); clearInterval(relogio); relogio = setInterval(tique, 200); if (!P.falou) { P.falou = true; falarMov(); } acordada(true); pintar(); }
function parar() { if (P) P.on = false; clearInterval(relogio); acordada(false); calar(); }
function pular(d) { const n = P.i + d; if (n < 0) return; if (n >= P.it.length) return acabar(); P.i = n; P.t = 0; P.ult = performance.now(); if (P.on) falarMov(); else P.falou = false; pintar(); }
async function acordada(q) { try { if (q && navigator.wakeLock) trava = await navigator.wakeLock.request('screen'); else if (trava) { await trava.release(); trava = null; } } catch (e) {} }
document.addEventListener('visibilitychange', () => { if (!document.hidden && P && P.on) acordada(true); });
function sino(longo) { try { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); (longo ? [523, 659, 784] : [659]).forEach((f, i) => { const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * .22; o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.18, t + .02); g.gain.exponentialRampToValueAtTime(.001, t + 1.3); o.connect(g).connect(audio.destination); o.start(t); o.stop(t + 1.4); }); } catch (e) {} }
function falar(t, forca) { if (!forca && !E.voz) return; try { const s = window.speechSynthesis; s.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'pt-BR'; u.rate = .92; const v = s.getVoices().find(x => /pt[-_]BR/i.test(x.lang)); if (v) u.voice = v; s.speak(u); } catch (e) {} }
function calar() { try { window.speechSynthesis.cancel(); } catch (e) {} }
const falarMov = () => { const m = M[P.it[P.i].m]; falar(m.nome + '. ' + m.passos.join(' ') + ' ' + m.respira); };

/* ---------- respiração ---------- */
let R = null;
function pararResp() { if (R) clearInterval(R.h); R = null; }
function respirar() {
  const cx = $('#resp'); if (!cx) return;
  if (R) { pararResp(); cx.classList.remove('vai'); $('#rfase').textContent = 'Toque para começar'; $('#rtempo').textContent = mmss(cx.dataset.min * 60); $('#rbtn').innerHTML = ic('play') + 'Começar a respirar'; return; }
  const tot = cx.dataset.min * 60, ini = performance.now(); cx.classList.remove('foi'); cx.classList.add('vai'); $('#rbtn').innerHTML = ic('pausa') + 'Parar'; sino();
  const passoR = () => { const t = (performance.now() - ini) / 1000; if (!$('#resp')) return pararResp(); if (t >= tot) { pararResp(); cx.classList.remove('vai'); cx.classList.add('foi'); $('#rfase').textContent = 'Pronto'; $('#rtempo').textContent = 'Percebeu a diferença?'; $('#rbtn').innerHTML = ic('play') + 'De novo'; sino(true); const f = $('#fimini'); if (f) { f.textContent = 'Ver meu Dia 1'; f.classList.remove('vazado'); } if (location.hash === '#/bonus/sono') { const s = E.sono[dia()] = E.sono[dia()] || {}; s.respirar = 1; salvar(); } return; }
    $('#rtempo').textContent = mmss(tot - t); $('#rfase').textContent = t % 10 < 4 ? 'Puxe o ar' : 'Solte devagar'; };
  R = { h: setInterval(passoR, 100) }; passoR();
}

/* ---------- relaxamento narrado ---------- */
let N = null;
T.calma = id => { const r = X.ob3 && X.ob3.relaxamentos.find(x => x.id === id); if (!r) return vitrine('ob3'); N = { r, i: 0, h: 0 }; return `<div class="calma">${img('sono', '')}<a class="volta" href="#/extras/ob3" aria-label="Voltar">${ic('volta')}</a><div><h1>${r.t}</h1><p id="frase">Diminua o brilho da tela e fique confortável.</p><button class="btn" data-a="calma" id="cbtn">${ic('play')}Começar</button></div></div>`; };
function calma() { if (N.h) { clearInterval(N.h); N.h = 0; calar(); acordada(false); $('#cbtn').innerHTML = ic('play') + 'Continuar'; return; }
  const cada = N.r.min * 60000 / N.r.frases.length, diz = () => { const p = $('#frase'); if (!p) return clearInterval(N.h); if (N.i >= N.r.frases.length) { clearInterval(N.h); N.h = 0; N.i = 0; acordada(false); p.textContent = 'Boa noite.'; $('#cbtn').innerHTML = ic('play') + 'Ouvir de novo'; return; } p.textContent = N.r.frases[N.i]; p.style.animation = 'none'; void p.offsetWidth; p.style.animation = ''; falar(N.r.frases[N.i], true); N.i++; };
  N.h = setInterval(diz, cada); diz(); acordada(true); $('#cbtn').innerHTML = ic('pausa') + 'Pausar'; }

/* ---------- festa e folhas ---------- */
const MARCOS = { 1: 'O dia mais difícil era este.', 7: 'Uma semana inteira cumprida.', 14: 'Duas semanas. Já virou rotina.', 21: 'Você completou o Desafio 21 Dias!', 30: 'Trinta dias. A trilha inteira é sua.' };
function festa(tit, frase, v, t, sentir) {
  camada.innerHTML = `<div class="festa" role="dialog" aria-modal="true" aria-label="${esc(tit)}"><canvas></canvas>${img('festa', 'Mulher comemorando ao lado da cadeira')}<div class="fcx"><h1>${tit}</h1><p class="lead">${frase}</p><p class="cont"><b>${v} de ${t}</b></p>${barra(v, t)}${sentir ? `<p class="perg">Como você se sentiu?</p><div class="chips centro">${[['leve', 'Leve'], ['bem', 'Bem'], ['cansada', 'Cansada']].map(x => `<button data-a="sentir" data-n="${sentir}" data-v="${x[0]}">${x[1]}</button>`).join('')}</div>` : ''}<button class="btn cheio" data-a="fecharfesta">Continuar</button></div></div>`;
  sino(true); confete($('canvas', camada)); $('.festa .btn', camada).focus();
}
function confete(c) { if (matchMedia('(prefers-reduced-motion:reduce)').matches) return; const k = c.getContext('2d'), w = c.width = innerWidth, h = c.height = innerHeight, cor = ['#D96B52', '#2F5D50', '#E9B7A6', '#EFE7DE', '#8FB0A2']; const p = Array.from({ length: 110 }, () => ({ x: Math.random() * w, y: -Math.random() * h * .8, v: 2 + Math.random() * 3, r: Math.random() * 6, g: 5 + Math.random() * 7, c: cor[Math.random() * 5 | 0] })); let q = 0; (function f() { if (!c.isConnected || q++ > 420) return; k.clearRect(0, 0, w, h); p.forEach(o => { o.y += o.v; o.r += .06; k.save(); k.translate(o.x + Math.sin(o.r) * 14, o.y); k.rotate(o.r); k.fillStyle = o.c; k.beginPath(); k.ellipse(0, 0, o.g, o.g * .5, 0, 0, 7); k.fill(); k.restore(); }); requestAnimationFrame(f); })(); }
function concluir(n) { n = +n; const nova = !E.feitos[n]; if (!nova) return void aviso(`Dia ${n} já está marcado. Repetir faz bem.`); E.feitos[n] = { d: dia(), s: '' }; if (!E.inicio) E.inicio = dia(); salvar(); festa(`Dia ${n} concluído!`, MARCOS[n] || (n < 30 ? `Amanhã: ${D[n].t.toLowerCase()}.` : 'Que caminho bonito.'), feitos(), 30, n); }
const folha = h => { camada.innerHTML = `<div class="fundo" data-a="fecharfolha"></div><div class="folha" role="dialog" aria-modal="true"><button class="x" data-a="fecharfolha" aria-label="Fechar">×</button>${h}</div>`; const b = $('.folha input,.folha .btn', camada); if (b) b.focus({ preventScroll: true }); };
function aviso(t) { const a = document.createElement('div'); a.className = 'aviso'; a.setAttribute('role', 'status'); a.textContent = t; document.body.append(a); setTimeout(() => a.remove(), 3500); }
function suporte() {
  const s = C.suporte, txt = encodeURIComponent('Oi! Preciso de ajuda com o app Pilates na Cadeira.'), q = [
    ['A voz não sai', 'Aumente o volume de mídia e tire o celular do silencioso. No treino, o botão no alto deve mostrar "Voz".'],
    ['Meu progresso sumiu', 'O progresso fica no aparelho e no navegador em que você treinou. Abra pelo mesmo lugar de sempre.'],
    ['Um movimento doeu', 'Pare na hora. No treino, toque em "Trocar por" para fazer uma versão mais suave. Se a dor continuar, procure seu médico.'],
    ['Comprei um extra e está fechado', 'Vá em Extras e toque em "Já comprei, tenho o código". O código está no e-mail da compra.']];
  folha(`<h2>Estamos com você</h2><p>Quase tudo se resolve em um minuto. Veja se é um destes casos:</p>${q.map(x => `<details class="faq"><summary>${x[0]}${ic('frente', 'seta')}</summary><p>${x[1]}</p></details>`).join('')}
  ${s.whatsapp ? `<a class="btn cheio" href="https://wa.me/${s.whatsapp}?text=${txt}">Chamar no WhatsApp</a>` : ''}${s.email ? `<a class="btn ${s.whatsapp ? 'vazado' : ''} cheio" href="mailto:${s.email}?subject=${txt}">Mandar um e-mail</a>` : ''}${!s.whatsapp && !s.email ? '<p class="dica"><b>Outro assunto?</b> Responda ao e-mail da sua compra e a gente resolve com você.</p>' : ''}`);
}
function pedirCodigo(erro) { folha(`<h2>Liberar um extra</h2><form data-f="codigo"><label>Código do e-mail da compra<input name="c" autocomplete="off" autocapitalize="characters" required placeholder="XX-XXXXX-XXXXX"></label>${erro ? `<p class="erro" role="alert">${erro}</p>` : ''}<button class="btn cheio">Liberar</button></form>`); }
let convite = null; addEventListener('beforeinstallprompt', e => { e.preventDefault(); convite = e; });
function instalar() { if (convite) { convite.prompt(); convite = null; return; } const ios = /iphone|ipad|ipod/i.test(navigator.userAgent); folha(`<h2>Colocar na tela do celular</h2><ol class="modo">${(ios ? ['Abra este endereço no Safari.', 'Toque no botão de compartilhar, o quadrado com a seta para cima.', 'Escolha "Adicionar à Tela de Início".'] : ['Abra este endereço no Chrome.', 'Toque nos três pontinhos, no alto.', 'Escolha "Adicionar à tela inicial" ou "Instalar app".']).map(x => `<li>${x}</li>`).join('')}</ol>${ios ? '<p class="nota">No iPhone, o ícone novo começa sem o seu progresso. Use "Levar meu progresso" antes.</p>' : ''}`); }
const empacota = o => btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const desempacota = s => JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g, '+').replace(/_/g, '/')))));
async function passar() { const u = location.origin + location.pathname + '#/levar/' + empacota({ nome: E.nome, email: E.email, dores: E.dores, inicio: E.inicio, feitos: E.feitos, fav: E.fav, codigos: E.codigos, ob1: E.ob1, ob2: E.ob2, ob3: E.ob3, diario: E.diario, noites: E.noites }); try { if (navigator.share) return void await navigator.share({ title: 'Meu progresso no Pilates na Cadeira', url: u }); await navigator.clipboard.writeText(u); aviso('Link copiado. Mande para você mesma e abra no outro celular.'); } catch (e) { if (e && e.name === 'AbortError') return; folha(`<h2>Seu link</h2><p>Copie e abra no outro celular. Ele leva seu e-mail e seu progresso, então não compartilhe com outras pessoas.</p><textarea readonly rows="5">${esc(u)}</textarea>`); } }

/* ---------- rotas ---------- */
let guardado = null;
function rota() {
  parar(); pararResp(); if (N && N.h) clearInterval(N.h); N = null; P = null; camada.innerHTML = '';
  const p = location.hash.replace(/^#\/?/, '').split('/');
  if (p[0] === 'levar' && p[1]) { try { const o = desempacota(p[1]); guardado = o; } catch (e) { aviso('Este link está incompleto. Copie de novo no outro celular.'); } history.replaceState(null, '', location.pathname + location.search + '#/'); if (guardado) { rota(); return confirmarLevar(); } p[0] = ''; }
  let h, aba = 'casa';
  if (!E.pronto) { h = T.inicio(); aba = ''; }
  else switch (p[0]) {
    case 'dia': h = T.dia(p[1]); break;
    case 'treino': h = T.treino(p[1], p[2]); aba = ''; break;
    case 'bonus': aba = 'bonus'; h = p[1] === 'cha' ? T.cha() : p[1] === 'sono' ? T.sono() : p[1] === 'express' ? T.express() : T.bonus(); break;
    case 'receita': aba = 'bonus'; h = T.receita(p[1]); break;
    case 'extras': aba = 'extras'; h = p[1] === 'ob1' ? (p[2] ? T.ob1dia(+p[2]) : T.ob1()) : T[p[1]] && NOMES[p[1]] ? T[p[1]]() : T.extras(); break;
    case 'calma': aba = ''; h = T.calma(p[1]); break;
    case 'eu': aba = 'eu'; h = T.eu(); break;
    default: h = T.home();
  }
  tela.innerHTML = h; document.body.classList.toggle('semabas', !aba);
  abas.innerHTML = aba ? [['casa', '#/', 'Treinos'], ['bonus', '#/bonus', 'Bônus'], ['extras', '#/extras', 'Extras'], ['eu', '#/eu', 'Você']].map(x => `<a href="${x[1]}" class="${aba === x[0] ? 'on' : ''}" ${aba === x[0] ? 'aria-current="page"' : ''}>${ic(x[0])}${x[2]}</a>`).join('') : '';
  if (P) pintar(); window.scrollTo(0, 0);
}
function refazer() { const y = scrollY; const P0 = P; tela.innerHTML && rota(); if (!P0) scrollTo(0, y); }
function confirmarLevar() { const n = Object.keys(guardado.feitos || {}).length; folha(`<h2>Trazer seu progresso?</h2><p>Este link tem ${n} ${n === 1 ? 'dia feito' : 'dias feitos'}. Ele substitui o que está neste celular.</p><button class="btn cheio" data-a="trazer">Trazer meu progresso</button><button class="btn vazado cheio" data-a="fecharfolha">Agora não</button>`); }

document.addEventListener('click', async ev => {
  const b = ev.target.closest('[data-a]'); if (!b) { if (ev.target.closest('.orbe')) respirar(); return; } const d = b.dataset;
  switch (d.a) {
    case 'suporte': suporte(); break;
    case 'fecharfolha': camada.innerHTML = ''; break;
    case 'codigo': pedirCodigo(); break;
    case 'concluir': concluir(d.n); break;
    case 'fechar': if (P.tipo === 'dia') concluir(P.id); else if (P.tipo === 'ob2') { const k = P.id.replace('-', ''); E.ob2[k] = (E.ob2[k] || 0) + 1; salvar(); festa('Rotina feita!', 'Três minutos que somam.', Object.keys(E.ob2).length, 12); } else if (P.tipo === 'ob1') ob1feito(+P.id); else if (P.tipo === 'ob3') { location.hash = '#/extras/ob3'; aviso('Rotina feita. Seu corpo agradece.'); } else { location.hash = '#/bonus/express'; aviso('Cinco minutos cumpridos. Muito bem.'); } if (P && P.tipo === 'dia' && !camada.innerHTML) location.hash = '#/'; break;
    case 'fecharfesta': camada.innerHTML = ''; if (/^#\/(treino\/dia|dia)/.test(location.hash)) location.hash = '#/'; else if (/^#\/treino\/ob2/.test(location.hash)) location.hash = '#/extras/ob2'; else if (/^#\/(treino|extras)\/ob1/.test(location.hash)) location.hash = '#/extras/ob1'; break;
    case 'sentir': if (E.feitos[d.n]) E.feitos[d.n].s = d.v; salvar(); b.parentNode.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); break;
    case 'ob1feito': ob1feito(+d.n); break;
    case 'play': if (P.on) { parar(); pintar(); } else { sino(); tocar(); } break;
    case 'prox': pular(1); break;
    case 'ant': pular(-1); break;
    case 'trocar': P.it[P.i].m = M[P.it[P.i].m].troca; if (P.on) falarMov(); else P.falou = false; pintar(); break;
    case 'voz': E.voz = !E.voz; salvar(); if (!E.voz) calar(); pintar(); break;
    case 'respirar': respirar(); break;
    case 'rmin': { if (R) respirar(); const r = $('#resp'); r.dataset.min = d.m; r.classList.remove('foi'); $('#rtempo').textContent = mmss(d.m * 60); $('#rfase').textContent = 'Toque para começar'; b.parentNode.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); break; }
    case 'calma': calma(); break;
    case 'tipo': filtro.tipo = d.t; $('#recs').innerHTML = cartoesRec(); b.parentNode.querySelectorAll('button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); break;
    case 'fav': E.fav = E.fav.includes(d.i) ? E.fav.filter(x => x !== d.i) : E.fav.concat(d.i); salvar(); b.classList.toggle('on'); aviso(E.fav.includes(d.i) ? 'Guardada nas favoritas' : 'Retirada das favoritas'); break;
    case 'dor': if (!d.d) E.dores = []; else E.dores = E.dores.includes(d.d) ? E.dores.filter(x => x !== d.d) : E.dores.concat(d.d); salvar(); b.closest('.dores').outerHTML = dores(); break;
    case 'diario': { const h = E.diario[dia()] = E.diario[dia()] || {}; h[d.k] = +d.v; salvar(); refazer(); break; }
    case 'marcar': { if (d.l === 'voz') E.voz = !E.voz; else { const o = d.l === 'sono' ? (E.sono[dia()] = E.sono[dia()] || {}) : E[d.l]; if (o[d.i]) delete o[d.i]; else o[d.i] = 1; } salvar(); if (R) { b.classList.toggle('on'); break; } refazer(); break; }
    case 'instalar': instalar(); break;
    case 'passar': passar(); break;
    case 'trazer': Object.assign(E, guardado, { pronto: true }); guardado = null; salvar(); for (const c of E.codigos) await abrirCodigo(c); rota(); aviso('Progresso de volta.'); break;
    case 'passo3': passo = 3; rota(); break;
    case 'pular': E.pronto = true; if (!E.inicio) E.inicio = dia(); salvar(); location.hash = '#/dia/1'; rota(); break;
  }
});
function ob1feito(n) { if (E.ob1['d' + (n - 1)]) return aviso('Este dia já está marcado.'); E.ob1['d' + (n - 1)] = 1; salvar(); festa(`Dia ${n} concluído!`, n < 7 ? `Amanhã: ${X.ob1.dias[n].t.toLowerCase()}.` : 'Protocolo de 7 dias completo.', X.ob1.dias.filter((_, i) => E.ob1['d' + i]).length, 7); }
document.addEventListener('submit', async ev => { ev.preventDefault(); const f = ev.target, dados = new FormData(f);
  if (f.dataset.f === 'entrar') { E.email = String(dados.get('email')).trim().toLowerCase(); E.nome = String(dados.get('nome')).trim(); salvar(); passo = 2; rota(); }
  if (f.dataset.f === 'codigo') { const k = await abrirCodigo(dados.get('c')); if (k) { camada.innerHTML = ''; location.hash = '#/extras/' + k; rota(); aviso(NOMES[k].t + ' liberado'); } else pedirCodigo('Esse código não abriu. Confira as letras no e-mail da compra.'); } });
document.addEventListener('input', ev => { if (ev.target.id === 'q') { filtro.q = ev.target.value; $('#recs').innerHTML = cartoesRec(); } });
document.addEventListener('keydown', ev => { if (ev.key === 'Escape' && $('.folha')) camada.innerHTML = ''; });
addEventListener('hashchange', rota);

/* ---------- partida ---------- */
(async function () {
  const chegou = [];
  for (const c of E.codigos.slice()) await abrirCodigo(c);
  for (const c of (params.get('liberar') || '').split(',')) { const k = await abrirCodigo(c); if (k) chegou.push(k); }
  if (params.has('liberar') || params.has('demo')) history.replaceState(null, '', location.pathname + location.hash);
  rota();
  if (chegou.length && E.pronto) aviso(chegou.length > 1 ? 'Seus extras foram liberados' : NOMES[chegou[0]].t + ' liberado');
  if ('serviceWorker' in navigator && window.isSecureContext && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
})();
