{
document.documentElement.classList.add('js');
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const kg = v => v.toLocaleString('pt-BR', { maximumFractionDigits: 2 });
const clock = s => `${String(s / 60 | 0).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const plain = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const ICONS = {
  home: 'M4 11 12 4l8 7v9h-5v-6H9v6H4z', plan: 'M5 6h14v14H5zM5 10h14M9 3v4M15 3v4', bar: 'M7 7v10M4 9v6M17 7v10M20 9v6M7 12h10',
  evo: 'M4 17l5-6 4 4 7-9', lib: 'M4 5h5v14H4zM9 5h5v14H9M16 6l3-1 2 13-3 1z', ok: 'M5 12.5l4.5 4.5L19 7', x: 'M6 6l12 12M18 6 6 18',
  star: 'M12 4l2.5 5.2 5.5.8-4 4 1 5.6-5-2.7-5 2.7 1-5.6-4-4 5.5-.8z'
};
const ico = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONS[n]}"/></svg>`;

/* The phone: a small working model of the app, kept only in memory. */
const ROUTINES = [
  { n: 'Treino A: Peito e Tríceps', x: [['Supino reto com barra', 'Peito', 'Barra', 92.5, 8, 2.5], ['Supino inclinado com halteres', 'Peito', 'Halteres', 32, 10, 2], ['Tríceps pulley com corda', 'Tríceps', 'Polia', 35, 12, 2.5]] },
  { n: 'Treino B: Costas e Bíceps', x: [['Puxada frontal', 'Costas', 'Polia', 72.5, 10, 2.5], ['Remada curvada com barra', 'Costas', 'Barra', 70, 8, 2.5], ['Rosca direta com barra', 'Bíceps', 'Barra', 35, 10, 2.5]] },
  { n: 'Treino C: Pernas', x: [['Agachamento livre', 'Quadríceps', 'Barra', 110, 8, 2.5], ['Leg press 45°', 'Quadríceps', 'Máquina', 240, 10, 5], ['Panturrilha sentado', 'Panturrilha', 'Máquina', 50, 15, 2.5]] }
];
const LIBRARY = [
  ...ROUTINES.flatMap(r => r.x.map(x => x.slice(0, 3))),
  ['Crucifixo reto com halteres', 'Peito', 'Halteres'], ['Crossover polia alta', 'Peito', 'Polia'], ['Remada baixa', 'Costas', 'Polia'],
  ['Desenvolvimento com halteres sentado', 'Ombros', 'Halteres'], ['Elevação lateral com halteres', 'Ombros', 'Halteres'], ['Rosca martelo', 'Bíceps', 'Halteres'],
  ['Cadeira extensora', 'Quadríceps', 'Máquina'], ['Stiff com barra', 'Posterior de coxa', 'Barra'], ['Elevação pélvica com barra', 'Glúteos', 'Barra'], ['Prancha', 'Abdômen', 'Peso corporal']
];
const DAYS = ['segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado', 'domingo'];
const today = new Date(), dow = (today.getDay() + 6) % 7;
const plan = [0, 1, null, 2, null, 0, null];
if (plan[dow] === null) plan[dow] = 0;
const weights = [84.1, 83.8, 83.9, 83.2, 82.8, 82.9, 82.1, 81.9, 81.4, 81.5, 80.9, 80.4, 80.6, 80, 79.8, 79.9, 79.5, 79.2];
const heat = Array.from({ length: 26 * 7 }, (_, i) => [2, 4, 6].includes(i % 7) || (i * 37) % 11 < 2 ? 0 : .35 + (i * 53) % 4 * .2);

const scr = $('#app'), view = $('#view'), tabs = $('#tabs'), over = $('#over');
let tab = 'home', work = null, rest = null, timer, range = 90, muscle = '', query = '', sheet = null, trained = false, toastTimer, fresh = -1;
const fav = new Set(['Agachamento livre']);
const say = (title, text) => { $('#hint b').textContent = title; $('#hint span').textContent = text; };
const toast = (text, pr) => {
  clearTimeout(toastTimer);
  $('#toast').innerHTML = `<div class="toast${pr ? ' pr' : ''}">${text}</div>`;
  toastTimer = setTimeout(() => $('#toast').innerHTML = '', 2200);
};
const chart = v => {
  const lo = Math.min(...v) - .3, hi = Math.max(...v) + .3;
  const d = 'M' + v.map((y, i) => `${(i / (v.length - 1) * 300).toFixed(1)} ${(110 - (y - lo) / (hi - lo) * 100).toFixed(1)}`).join('L');
  return `<svg class="chart" viewBox="0 0 300 120" preserveAspectRatio="none" role="img" aria-label="Peso corporal, de ${kg(v[0])} a ${kg(v.at(-1))} kg"><path d="${d}L300 120L0 120Z" fill="var(--f)" opacity=".18"/><path d="${d}" fill="none" stroke="var(--f)" stroke-width="2.5"/></svg>`;
};
const card = (label, value) => `<div class="card"><span class="sub">${label}</span><b>${value}</b></div>`;
const found = () => LIBRARY.filter(x => (!muscle || x[1] === muscle) && plain(x.join(' ')).includes(plain(query)))
  .map(([n, m, q]) => `<div class="card row"><div class="grow"><b>${n}</b><div class="sub">${m} · ${q}</div></div><button class="star" data-a="fav" data-i="${n}" aria-pressed="${fav.has(n)}" aria-label="Favoritar ${n}">${ico('star')}</button></div>`).join('')
  || '<div class="card">Nada encontrado nesta amostra. O app tem 264 exercícios e aceita os seus.</div>';

const VIEWS = {
  home() {
    const monday = new Date(today); monday.setDate(today.getDate() - dow);
    const week = DAYS.map((d, i) => {
      const x = new Date(monday); x.setDate(monday.getDate() + i);
      const done = i < dow && plan[i] !== null || i === dow && trained;
      return `<div class="${i === dow ? 'now' : ''}"><small>${d[0].toUpperCase()}</small><b>${x.getDate()}</b><i class="${done ? '' : plan[i] !== null ? 'p' : 'n'}"></i></div>`;
    }).join('');
    const routine = plan[dow] === null ? 'Descanso' : ROUTINES[plan[dow]].n;
    return `<h4>RepForge</h4><div class="sub">${today.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'short' })}</div>
      <div class="card"><b>Esta semana</b><div class="week">${week}</div><div class="row"><span class="tile">${ico('bar')}</span><div class="grow"><div class="sub">${trained ? 'Feito hoje' : 'Hoje'}</div><b>${work ? work.n : routine}</b></div><button class="pill" data-a="start">${work ? 'Retomar' : 'Iniciar'}</button></div></div>
      <div class="card"><div class="row"><div class="grow sub">Peso corporal</div><button class="pill" data-a="weigh">+ Registrar</button></div><p><span class="big">${kg(weights.at(-1))}</span> kg</p>${chart(weights)}</div>
      <div class="card"><b>31 semanas seguidas</b><div class="sub">${trained ? 133 : 132} treinos no total</div></div>`;
  },
  plan: () => `<h4>Plano</h4><div class="sub">Toque em um dia para trocar a ficha</div>
    ${DAYS.map((d, i) => `<button class="day" data-a="day" data-i="${i}">${d}<span class="${plan[i] === null ? 'r' : ''}">${plan[i] === null ? 'Descanso' : ROUTINES[plan[i]].n.split(': ')[1]}</span></button>`).join('')}
    <p class="sub" style="margin-top:18px">Rotinas</p>${ROUTINES.map(r => `<div class="card row"><span class="tile">${ico('bar')}</span><div><b>${r.n}</b><div class="sub">${r.x.length} exercícios</div></div></div>`).join('')}`,
  evo: () => `<h4>Evolução</h4><div class="sub">Acompanhe consistência, não perfeição.</div>
    <div class="two">${card('Dias treinados', trained ? 133 : 132)}${card('Peso', kg(weights.at(-1)) + ' kg')}</div>
    <div class="card"><b>Atividade</b><div class="heat" role="img" aria-label="Mapa de atividade das últimas 26 semanas">${heat.map(o => `<i style="opacity:${o || .09}"></i>`).join('')}</div><div class="sub">Cada quadrado é um dia</div></div>
    <div class="card"><b>Peso corporal</b><div class="seg">${[[30, '30d'], [90, '90d'], [0, 'Tudo']].map(([n, t]) => `<button data-a="range" data-i="${n}" aria-pressed="${range === n}">${t}</button>`).join('')}</div>${chart(weights.slice(range === 30 ? -5 : range === 90 ? -10 : 0))}</div>`,
  lib: () => `<h4>Biblioteca</h4><div class="sub">Amostra dos 264 exercícios do app</div>
    <input class="search" id="busca" aria-label="Buscar exercício" placeholder="Nome, músculo ou equipamento" value="${esc(query)}">
    <div class="chips">${['Peito', 'Costas', 'Ombros', 'Bíceps', 'Quadríceps', 'Glúteos'].map(m => `<button data-a="muscle" data-i="${m}" aria-pressed="${muscle === m}">${m}</button>`).join('')}</div><div id="found">${found()}</div>`,
  work() {
    const e = work.x[work.i], all = work.x.flatMap(x => x.s), n = all.filter(s => s.ok).length;
    const stepper = (s, i, f, name) => `<div class="num"><button data-a="step" data-i="${i}" data-f="${f}" data-d="-1" aria-label="Diminuir ${name} da série ${i + 1}">−</button><span id="n${f}${i}">${kg(s[f])}</span><button data-a="step" data-i="${i}" data-f="${f}" data-d="1" aria-label="Aumentar ${name} da série ${i + 1}">+</button></div>`;
    return `<div class="row"><button class="round" data-a="leave" aria-label="Sair do treino">${ico('x')}</button><div class="grow" style="text-align:center"><b>${work.n}</b><div class="sub">${n}/${all.length} séries</div></div><button class="round ok" data-a="finish" aria-label="Finalizar">${ico('ok')}</button></div>
      <div class="prog"><i style="width:${n / all.length * 100}%"></i></div>
      <div class="row sub"><span class="grow">Exercício ${work.i + 1} / ${work.x.length}</span><span>Volume ${kg(volume(all))} kg</span></div>
      <h4 style="font-size:21px;margin:12px 0 10px">${e.n}</h4><span class="tag">${e.m}</span><span class="tag">${e.q}</span><span class="tag pr">Recorde: ${kg(e.pr)} kg</span>
      <div class="card"><div class="set head sub"><span></span><span>PESO (KG)</span><span>REPS</span><span></span></div>
      ${e.s.map((s, i) => `<div class="set${s.ok ? ' ok' : ''}${fresh === i ? ' new' : ''}"><b>${i + 1}</b>${stepper(s, i, 'k', 'peso')}${stepper(s, i, 'r', 'repetições')}<button class="chk" data-a="log" data-i="${i}" aria-pressed="${!!s.ok}" aria-label="Registrar série ${i + 1}"><i>${ico('ok')}</i></button></div>`).join('')}
      <button class="main add" data-a="more">+ Série</button></div>${rest ? '<div style="height:170px"></div>' : ''}`;
  },
  done() {
    const all = work.x.flatMap(x => x.s), count = all.filter(s => s.ok).length, muscles = {};
    for (const x of work.x) { const n = x.s.filter(s => s.ok).length; if (n) muscles[x.m] = (muscles[x.m] || 0) + n; }
    const records = work.x.filter(x => x.hit);
    return `<div class="tick">${ico('ok')}</div><h4 style="text-align:center">Treino concluído</h4>
      <div class="three">${card('Duração', Math.max(1, Math.round((Date.now() - work.t) / 6e4)) + ' min')}${card('Séries', count)}${card('Volume', kg(volume(all)) + ' kg')}</div>
      ${records.length ? `<p class="sub" style="margin-top:18px">Novos recordes</p>${records.map(x => `<div class="card row"><span class="tag pr">PR</span><span class="grow">${x.n}</span><b style="color:var(--em)">${kg(x.pr)} kg</b></div>`).join('')}` : ''}
      <p class="sub" style="margin-top:18px">Músculos treinados</p><div class="card">${Object.entries(muscles).map(([k, v]) => `<div class="row"><span class="grow">${k}</span><span class="sub">${v} ${v === 1 ? 'série' : 'séries'}</span></div>`).join('')}</div>`;
  }
};
const volume = sets => sets.reduce((a, s) => a + (s.ok ? s.k * s.r : 0), 0);

function draw(top) {
  const at = top ? 0 : view.scrollTop, f = document.activeElement?.closest?.('#app [data-a]');
  const key = f && ['a', 'i', 'f', 'd'].filter(k => f.dataset[k] !== undefined).map(k => `[data-${k}="${f.dataset[k]}"]`).join('');
  view.innerHTML = VIEWS[tab](); view.scrollTop = at;
  tabs.className = tab === 'work' || tab === 'done' ? 'foot' : 'tabs';
  const last = work && work.i === work.x.length - 1;
  tabs.innerHTML = tab === 'work' ? `<button class="main o" data-a="prev" ${work.i ? '' : 'disabled'}>Anterior</button><button class="main" data-a="${last ? 'finish' : 'next'}">${last ? 'Finalizar' : 'Próximo'}</button>`
    : tab === 'done' ? '<button class="main" data-a="close">Concluir</button>'
    : [['home', 'Início'], ['plan', 'Plano'], 0, ['evo', 'Evolução'], ['lib', 'Biblioteca']].map(t => t ? `<button data-a="tab" data-i="${t[0]}" ${tab === t[0] ? 'aria-current="page"' : ''}>${ico(t[0])}${t[1]}</button>` : `<button class="go" data-a="start"><span>${ico('bar')}</span>${work ? 'Retomar' : 'Iniciar'}</button>`).join('');
  drawOver(); fresh = -1;
  if (key) $(key, scr)?.focus({ preventScroll: true });
}
function drawOver() {
  const enter = over.childElementCount ? '' : ' enter';
  over.innerHTML = sheet !== null ? `<div class="sheet${enter}" role="dialog" aria-label="Registrar peso"><b>Registrar peso</b><div class="num"><button data-a="w" data-i="-1" aria-label="Diminuir peso">−</button><span>${kg(sheet)} kg</span><button data-a="w" data-i="1" aria-label="Aumentar peso">+</button></div><div class="row"><button class="main o" data-a="wx">Cancelar</button><button class="main" data-a="ws">Salvar</button></div></div>`
    : rest && tab === 'work' ? `<div class="rest${enter}"><span class="sub">Descanso</span><b id="rt">${clock(rest.s)}</b><div class="prog"><i id="rp" style="width:${rest.s / rest.of * 100}%"></i></div><div class="row"><button class="pill" data-a="plus">+15s</button><span class="grow"></span><button class="main" data-a="skip">Pular</button></div></div>` : '';
}
function stopRest() { clearInterval(timer); rest = null; }
function startRest() {
  stopRest(); rest = { s: 90, of: 90 };
  timer = setInterval(() => {
    if (--rest.s <= 0) { stopRest(); toast('Descanso terminado'); if (tab === 'work') draw(); }
    else if ($('#rt')) { $('#rt').textContent = clock(rest.s); $('#rp').style.width = rest.s / rest.of * 100 + '%'; }
  }, 1000);
}
const HINTS = {
  home: ['Comece por aqui', 'Toque em Iniciar, registre séries e termine o treino.'],
  plan: ['A semana do seu jeito', 'Toque nos dias para trocar a ficha ou marcar descanso. O Início muda junto.'],
  evo: ['Progresso à vista', 'Troque o período do gráfico. Registre um peso no Início e veja a linha andar.'],
  lib: ['Ache qualquer exercício', 'Busque “costas” ou “halteres”, filtre por músculo e marque favoritos.']
};
const show = name => { tab = name; draw(true); };
const ACTIONS = {
  tab(b) { show(b.dataset.i); say(...HINTS[b.dataset.i]); },
  start() {
    if (!work) {
      const r = ROUTINES[plan[dow] ?? 0];
      work = { n: r.n, i: 0, t: Date.now(), x: r.x.map(([n, m, q, k, reps, step]) => ({ n, m, q, pr: k, step, s: [0, 1, 2].map(i => ({ k, r: reps - i })) })) };
    }
    show('work'); say('Registre a primeira série', 'Aumente o peso com + e toque no ✓. Passou do recorde? O app avisa.');
  },
  step(b) {
    const e = work.x[work.i], s = e.s[b.dataset.i], f = b.dataset.f, d = +b.dataset.d;
    s[f] = f === 'k' ? Math.max(0, s.k + d * e.step) : Math.max(1, s.r + d);
    const o = $(`#n${f}${b.dataset.i}`);
    o.textContent = kg(s[f]); o.style.setProperty('--d', d * 9 + 'px'); o.classList.remove('roll'); void o.offsetWidth; o.classList.add('roll');
  },
  log(b) {
    const e = work.x[work.i], i = +b.dataset.i, s = e.s[i];
    s.ok = !s.ok;
    if (s.ok) {
      const pr = s.k > e.pr;
      if (pr) { e.pr = s.k; e.hit = true; }
      e.s.slice(i + 1).forEach(o => { if (!o.ok) o.k = s.k; });
      fresh = i; startRest(); toast(pr ? `Novo PR: ${kg(s.k)} kg` : 'Série registrada', pr);
      say(...pr ? ['Recorde novo!', 'Ele fica salvo e aparece no resumo do treino.'] : ['Descanso contando', 'Toque em Pular para seguir. No app, dá para registrar a próxima série direto na notificação.']);
    }
    draw();
  },
  more() { const s = work.x[work.i].s, l = s.at(-1); s.push({ k: l.k, r: l.r }); draw(); },
  next() { work.i++; draw(true); }, prev() { work.i--; draw(true); },
  leave() { show('home'); say('Treino guardado', 'Nada se perde ao sair. Toque em Retomar para voltar de onde parou.'); },
  plus() { rest.s += 15; rest.of = Math.max(rest.of, rest.s); drawOver(); },
  skip() { stopRest(); draw(); },
  finish() {
    if (!work.x.some(x => x.s.some(s => s.ok))) return toast('Registre uma série antes');
    stopRest(); show('done'); say('Treino fechado', 'Duração, volume, recordes e músculos na mesma tela. No app, o resumo também vira imagem para compartilhar.');
  },
  close() { trained = true; work = null; show('home'); say('Dia marcado', 'O ponto de hoje ficou verde e a contagem subiu. Agora explore as outras abas.'); },
  day(b) { const i = b.dataset.i; plan[i] = plan[i] === null ? 0 : plan[i] === 2 ? null : plan[i] + 1; draw(); },
  range(b) { range = +b.dataset.i; draw(); },
  muscle(b) { muscle = muscle === b.dataset.i ? '' : b.dataset.i; draw(); },
  fav(b) { const n = b.dataset.i; fav.delete(n) || fav.add(n); draw(); },
  weigh() { sheet = weights.at(-1); drawOver(); },
  w(b) { sheet = Math.round((sheet + b.dataset.i * .1) * 10) / 10; $('#over .num span').textContent = kg(sheet) + ' kg'; },
  wx() { sheet = null; drawOver(); },
  ws() { weights.push(sheet); sheet = null; draw(); toast('Peso registrado'); }
};
scr.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) ACTIONS[b.dataset.a](b); });
scr.addEventListener('input', e => { if (e.target.id === 'busca') { query = e.target.value; $('#found').innerHTML = found(); } });
draw();

/* Opening animation */
const cover = $('#open'), intro = createIntro($('svg', cover));
const end = () => { intro.stop(); cover.classList.add('off'); };
const play = () => { cover.classList.remove('off'); intro.play(() => setTimeout(end, 250)); };
cover.onclick = end;
$('#again').onclick = () => { $('#celular').scrollIntoView({ block: 'center' }); play(); };
if (calm) cover.classList.add('off');
else { const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) { seen.disconnect(); play(); } }, { threshold: .4 }); seen.observe(scr); }

/* Theme and accent, the same eight colours as the app */
const COLORS = [['Verde', '#3DDC7A', '#157A3F'], ['Brasa', '#FF8A3D', '#A63600'], ['Rosa', '#FF7A93', '#B3123F'], ['Violeta', '#B9A2FF', '#6340C9'], ['Índigo', '#9DB0FF', '#3949B8'], ['Céu', '#5CC8FF', '#006494'], ['Turquesa', '#3FD9C6', '#006B60'], ['Dourado', '#F2C14E', '#7A5600']];
let light = false, color = 0;
const look = $('#look');
look.innerHTML = '<button class="t" data-t="0">Escuro</button><button class="t" data-t="1">Claro</button>' + COLORS.map((c, i) => `<button class="c" data-c="${i}" style="--c:${c[1]}" aria-label="Destaque ${c[0]}"></button>`).join('');
const paint = () => {
  scr.classList.toggle('light', light); scr.style.setProperty('--f', COLORS[color][light ? 2 : 1]);
  $$('.t', look).forEach(b => b.setAttribute('aria-pressed', !!+b.dataset.t === light));
  $$('.c', look).forEach(b => b.setAttribute('aria-pressed', +b.dataset.c === color));
};
look.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.t) light = !!+b.dataset.t; else color = +b.dataset.c; paint(); };
paint();

/* Rest of the page */
let set = 2, left = 74, visible = false;
const note = $('#nt'), noteDraw = () => { note.textContent = clock(left); $('#np').style.width = Math.min(100, left / 90 * 100) + '%'; };
$('#nlog').onclick = () => { set++; left = 90; $('#nx').textContent = set <= 4 ? `Próxima: série ${set} de 4 · 92,5 kg × 8` : 'Exercício concluído'; $('#nlog').disabled = set > 4; noteDraw(); };
$('#n15').onclick = () => { left += 15; noteDraw(); };
const noteSeen = new IntersectionObserver(([e]) => visible = e.isIntersecting); noteSeen.observe(note);
setInterval(() => { if (visible && left > 0) { left--; noteDraw(); } }, 1000);
const gal = $('.gal'), go = d => gal.scrollBy({ left: d * (gal.firstElementChild.offsetWidth + 22) * 2, behavior: calm ? 'auto' : 'smooth' });
$('#gp').onclick = () => go(-1); $('#gn').onclick = () => go(1);
gal.addEventListener('keydown', e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); go(e.key === 'ArrowLeft' ? -1 : 1); } });
/* Gallery: screens turn towards the centre as they pass. */
const figs = [...gal.children], coverflow = () => {
  const mid = gal.clientWidth / 2;
  for (const f of figs) {
    const d = Math.max(-1, Math.min(1, (f.offsetLeft - gal.scrollLeft + f.offsetWidth / 2 - mid) / Math.max(mid, 480)));
    f.firstElementChild.style.transform = `perspective(1100px) rotateY(${d * -38}deg) translateZ(${-Math.abs(d) * 90}px)`;
  }
};
if (!calm) { gal.addEventListener('scroll', coverflow, { passive: true }); new ResizeObserver(coverflow).observe(gal); }
const rise = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in-view'); rise.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
$$('.rise,.turn').forEach(e => rise.observe(e));
}
