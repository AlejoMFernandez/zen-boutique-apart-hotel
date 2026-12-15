// Zen Boutique Apart Hotel · La Paloma — intro (ensō), reservas en dos toques, suites, WOW, galería, mapa
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const html = document.documentElement;
const celu = () => matchMedia('(max-width: 767px)').matches;
const raton = matchMedia('(hover:hover) and (pointer:fine)').matches;
const T = celu() ? 0.78 : 1;
html.style.setProperty('--t', T);
const espera = ms => new Promise(r => setTimeout(r, ms));
const WA = '59892512725';

/* =========================================================
   DATOS
   ========================================================= */
const SUITES = [
  { id: 'spa', nombre: 'Spa Suite', tag: 'Spa', cap: 4, capTxt: 'hasta 4', fotos: 8,
    corta: '40 m² · jacuzzi doble · vista al mar',
    linea: 'Primer piso, con jacuzzi doble en el baño y balcón con parrillero frente al mar.',
    extras: ['Jacuzzi doble', 'Parrillero', 'Kitchenette', 'Vista al mar'] },
  { id: 'tranquilidad', nombre: 'Suite Tranquilidad', tag: 'Planta baja', cap: 4, capTxt: 'hasta 4', fotos: 8,
    corta: '40 m² · deck al jardín · hidromasaje',
    linea: 'En planta baja, con deck al jardín, parrillero propio y ducha de hidromasaje.',
    extras: ['Ducha de hidromasaje', 'Parrillero', 'Kitchenette', 'Deck'] },
  { id: 'spa2', nombre: 'Spa Suite 2 Ambientes', tag: 'Familias', cap: 5, capTxt: 'hasta 5', fotos: 8,
    corta: '46 m² · 2 dormitorios · jacuzzi',
    linea: 'Dos dormitorios (uno con cucheta para los chicos), jacuzzi y balcón con vista.',
    extras: ['2 dormitorios', 'Jacuzzi', 'Parrillero', 'Kitchenette'] },
];
const SERV = [
  { n: 'Desayuno en tu suite', img: 'img/w-desayuno.webp', tag: 'Incluido', p: 'A la carta, a la hora que elijas.' },
  { n: 'Parrillero privado', img: 'img/w-parrilla.webp', tag: 'En cada suite', p: 'En tu balcón, con la primera leña de regalo.' },
  { n: 'Pileta climatizada', img: 'img/w-pileta.webp', tag: 'Diciembre a Turismo', p: '9 metros de largo, con escalón para los chicos.' },
  { n: 'Servicio de playa', img: 'img/w-playa.webp', tag: 'Sin costo', p: 'Reposeras, sombrilla y toallas para Playa Anaconda.' },
  { n: 'Balcón al mar', img: 'img/w-balcon.webp', tag: 'En cada suite', p: 'Mesa afuera y el mar enfrente.' },
  { n: 'Lounge con fogón', img: 'img/w-fogon.webp', tag: 'Para todos', p: 'Fuego y cielo para las noches frescas.' },
  { n: 'Jacuzzi doble', img: 'img/w-jacuzzi.webp', tag: 'Suites Spa', p: 'En las Spa Suite y Spa Suite 2 Ambientes.' },
  { n: 'Masajes en tu suite', img: 'img/w-masajes.webp', tag: 'Con cargo', cargo: true, p: 'Sin salir de la habitación.' },
];
const CATS = [
  { id: 'casa', nombre: 'La casa', n: 7 },
  { id: 'pileta', nombre: 'Pileta', n: 3 },
  { id: 'jardin', nombre: 'Jardín', n: 6 },
  { id: 'fogon', nombre: 'Fogón', n: 2 },
  { id: 'desayuno', nombre: 'Desayuno', n: 2 },
  { id: 'alrededores', nombre: 'Playa y atardeceres', n: 6 },
];

/* =========================================================
   UTILIDADES
   ========================================================= */
let LQIP = {};
const lqipListo = Promise.race([fetch('img/lqip.json').then(r => r.ok ? r.json() : {}).then(m => { LQIP = m || {}; }).catch(() => {}), espera(900)]);
const previa = src => { const d = LQIP[src.replace(/-l\.webp$/, '-s.webp')] || LQIP[src]; return d ? `<span class="foto__previa" style="background-image:url('${d}')"></span>` : ''; };
function foto(src, alt, { lazy = true, srcset, sizes } = {}) {
  const f = document.createElement('div'); f.className = 'foto';
  const i = new Image(); i.alt = alt || ''; i.decoding = 'async'; i.draggable = false; i.width = 1200; i.height = 900;
  if (lazy) i.loading = 'lazy';
  if (srcset) { i.srcset = srcset; i.sizes = sizes || '100vw'; }
  i.onload = () => f.classList.add('ok');
  const pv = previa(src); if (pv) { f.insertAdjacentHTML('afterbegin', pv); f.classList.add('con-previa'); }
  i.src = src; f.append(i);
  if (i.complete && i.naturalWidth) f.classList.add('ok');
  return f;
}
// arrastre con mouse en filas con scroll-snap (fluido, desde cualquier punto)
function arrastrable(pista, alClick) {
  let x0 = 0, s0 = 0, movio = false, activo = false, id = null;
  pista.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    activo = true; movio = false; x0 = e.clientX; s0 = pista.scrollLeft; id = e.pointerId;
  });
  pista.addEventListener('pointermove', e => {
    if (!activo || e.pointerId !== id) return;
    const dx = e.clientX - x0;
    if (!movio && Math.abs(dx) > 5) { movio = true; pista.classList.add('arrastrando'); pista.setPointerCapture(id); }
    if (movio) pista.scrollLeft = s0 - dx;
  });
  const fin = e => {
    if (!activo) return; activo = false;
    if (movio) {
      const hijos = [...pista.children]; const w = hijos[0]?.getBoundingClientRect().width || pista.clientWidth; const dx = e.clientX - x0;
      let i = Math.round(s0 / w); if (Math.abs(dx) > w * 0.12) i += dx < 0 ? 1 : -1;
      i = Math.max(0, Math.min(i, hijos.length - 1));
      pista.classList.remove('arrastrando');
      pista.scrollTo({ left: i * w, behavior: 'smooth' });
    } else if (alClick && e.type === 'pointerup') alClick(e);
  };
  pista.addEventListener('pointerup', fin); pista.addEventListener('pointercancel', fin);
  pista.addEventListener('click', e => { if (movio) { e.preventDefault(); e.stopPropagation(); } }, true);
  pista.addEventListener('dragstart', e => e.preventDefault());
}
const indice = p => Math.round(p.scrollLeft / Math.max(1, p.clientWidth));
function toast(t) {
  let el = $('.toast');
  if (!el) { el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); document.body.append(el); }
  el.textContent = t; el.classList.add('on'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('on'), 3400);
}

/* =========================================================
   KIT (estadías por WhatsApp + promo editable + panel)
   ========================================================= */
let kit = null, kitListo = null;
function cargarKit() {
  return kitListo ||= import('../kit/kit.js?v=1').then(m => m.initKit({ config: 'cliente.json', badge: false }))
    .then(k => { kit = k; pintarCal(); return k; }).catch(e => { console.error('[zen] kit', e); kitListo = null; });
}
addEventListener('load', () => setTimeout(cargarKit, 1800), { once: true });
// la promo que carga el dueño: si "otra" está vacía, se esconde
document.addEventListener('kit:destacados', e => {
  const p = e.detail?.promo || {};
  const otra = $('[data-promo-otra]'); if (otra) otra.hidden = !(p.otra || '').trim();
});

/* =========================================================
   RESERVAS: suite + llegada + salida → WhatsApp (en dos toques)
   ========================================================= */
const R = { suite: 'spa', llegada: null, salida: null, mes: null, hover: null };
const fmt = f => { const [y, m, d] = f.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d)); };
const iso = dt => dt.toISOString().slice(0, 10);
const sumarDias = (f, n) => { const d = fmt(f); d.setUTCDate(d.getUTCDate() + n); return iso(d); };
const hoyUY = () => { const p = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Montevideo', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()); return p; };
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const DIAS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
const corta = f => { const d = fmt(f); return `${DIAS[d.getUTCDay()]} ${d.getUTCDate()} ${MESES[d.getUTCMonth()].slice(0, 3)}`; };
const noches = (a, b) => Math.round((fmt(b) - fmt(a)) / 864e5);
const nochesEntre = (a, b) => { const r = []; for (let f = a; f < b; f = sumarDias(f, 1)) r.push(f); return r; };
const ocupadas = () => { try { return kit?.estadias?.ocupadas(R.suite) || new Set(); } catch (_) { return new Set(); } };
const sumarMes = (ym, k) => { const [y, m] = ym.split('-').map(Number); return new Date(Date.UTC(y, m - 1 + k, 1)).toISOString().slice(0, 7); };

function armarReserva() {
  const lista = $('[data-res-suites]'); if (!lista) return;
  lista.innerHTML = SUITES.map(s => `
    <div class="rs" data-rs="${s.id}">
      <button type="button" class="rs__elegir" aria-pressed="false" aria-label="Elegir ${s.nombre}"></button>
      <div class="foto rs__foto${LQIP[`img/u/${s.id}-1-s.webp`] ? ' con-previa' : ''}">${previa(`img/u/${s.id}-1-s.webp`)}<img src="img/u/${s.id}-1-s.webp" alt="" width="200" height="150" loading="lazy" decoding="async"></div>
      <div class="rs__tx"><b>${s.nombre}</b><small>${s.corta} · ${s.capTxt}</small>
        <a class="rs__fotos" href="#suite-${s.id}" data-ver-suite="${s.id}">Ver las ${s.fotos} fotos</a></div>
      <span class="rs__check" aria-hidden="true"></span>
    </div>`).join('');
  $$('.rs__foto img', lista).forEach(i => { const f = i.parentElement; const ok = () => f.classList.add('ok'); i.complete && i.naturalWidth ? ok() : (i.onload = ok); });
  lista.addEventListener('click', e => {
    const b = e.target.closest('.rs__elegir'); if (b) elegirSuite(b.closest('.rs').dataset.rs);
  });
  const base = hoyUY(); R.mes = base.slice(0, 7);
  const [y, m, d] = base.split('-').map(Number); if (new Date(Date.UTC(y, m, 0)).getUTCDate() - d < 7) R.mes = sumarMes(R.mes, 1);
  $('[data-cal]').addEventListener('click', e => {
    const mv = e.target.closest('[data-cal-mes]');
    if (mv) { R.mes = sumarMes(R.mes, +mv.dataset.calMes); pintarCal(); return; }
    const c = e.target.closest('[data-f]'); if (!c || c.disabled) return;
    const f = c.dataset.f;
    if (!R.llegada || R.salida || f <= R.llegada) { R.llegada = f; R.salida = null; }
    else {
      const occ = ocupadas();
      if (nochesEntre(R.llegada, f).some(n => occ.has(n))) { toast('Hay noches ocupadas en el medio: probá otras fechas u otra suite.'); R.llegada = occ.has(f) ? null : f; R.salida = null; }
      else R.salida = f;
    }
    R.hover = null; pintarCal(); pintarResumen();
  });
  if (raton) $('[data-cal]').addEventListener('pointerover', e => {
    if (!R.llegada || R.salida) return;
    const c = e.target.closest('[data-f]'); const f = c && !c.disabled ? c.dataset.f : null;
    if (f === R.hover) return; R.hover = f; requestAnimationFrame(pintarCal);
  });
  $('[data-res-ir]').addEventListener('click', reservar);
  elegirSuite('spa', false);
}
function elegirSuite(id, avisar = true) {
  R.suite = id;
  $$('.rs').forEach(r => { const on = r.dataset.rs === id; r.classList.toggle('on', on); $('.rs__elegir', r).setAttribute('aria-pressed', on); });
  // si las fechas elegidas chocan con la ocupación de esta suite, se limpian
  if (R.llegada && R.salida && nochesEntre(R.llegada, R.salida).some(n => ocupadas().has(n))) { R.salida = null; if (avisar) toast('Esa suite está ocupada en esas noches: elegí otras fechas.'); }
  pintarCal(); pintarResumen();
}
function pintarCal() {
  const cal = $('[data-cal]'); if (!cal || !R.mes) return;
  const base = hoyUY(); const occ = ocupadas(); const meses = [R.mes, sumarMes(R.mes, 1)];
  const fin = R.salida || (R.llegada && R.hover && R.hover > R.llegada ? R.hover : null);
  $('[data-cal-tits]', cal).innerHTML = meses.map((ym, i) => { const [y, m] = ym.split('-').map(Number); return `<span class="cal__tit${i ? ' cal__tit--2' : ''}">${MESES[m - 1][0].toUpperCase() + MESES[m - 1].slice(1)} ${y}</span>`; }).join('');
  $('[data-cal-meses]', cal).innerHTML = meses.map(ym => {
    const [y, m] = ym.split('-').map(Number); const dias = new Date(Date.UTC(y, m, 0)).getUTCDate();
    const off = (new Date(Date.UTC(y, m - 1, 1)).getUTCDay() + 6) % 7;
    let celdas = '<span></span>'.repeat(off);
    for (let d = 1; d <= dias; d++) {
      const f = `${ym}-${String(d).padStart(2, '0')}`; const o = occ.has(f); const pasado = f < base;
      const cls = ['cal__d'];
      if (f === base) cls.push('is-hoy'); if (o) cls.push('is-occ');
      if (f === R.llegada) cls.push('is-ini'); if (f === fin) cls.push('is-fin');
      if (R.llegada && fin && f > R.llegada && f < fin) cls.push(R.salida ? 'is-in' : 'is-prev');
      const elegible = !pasado && (!o || (R.llegada && !R.salida && f > R.llegada));
      celdas += `<button type="button" class="${cls.join(' ')}" data-f="${f}" ${elegible ? '' : 'disabled'} aria-pressed="${f === R.llegada || f === R.salida}" aria-label="${corta(f)}${o ? ' · ocupada' : ''}">${d}</button>`;
    }
    return `<div class="cal__mes"><div class="cal__sem">${['lu', 'ma', 'mi', 'ju', 'vi', 'sá', 'do'].map(x => `<span>${x}</span>`).join('')}</div><div class="cal__grid">${celdas}</div></div>`;
  }).join('');
  $('[data-cal-mes="-1"]', cal).disabled = R.mes <= base.slice(0, 7);
  const ayuda = $('[data-res-ayuda]');
  ayuda.textContent = !R.llegada ? 'Tocá el día que llegás' : !R.salida ? 'Ahora, el día que te vas' : 'Listo: revisá y reservá';
}
function pintarResumen() {
  const s = SUITES.find(x => x.id === R.suite);
  $('[data-res-que]').textContent = s.nombre;
  $('[data-res-cuando]').textContent = R.llegada && R.salida
    ? `${corta(R.llegada)} → ${corta(R.salida)} · ${noches(R.llegada, R.salida)} ${noches(R.llegada, R.salida) === 1 ? 'noche' : 'noches'}`
    : R.llegada ? `Llegás el ${corta(R.llegada)} · falta la salida` : 'Elegí llegada y salida';
}
async function reservar() {
  if (!R.llegada || !R.salida) {
    toast(R.llegada ? 'Tocá en el calendario el día que te vas.' : 'Tocá en el calendario el día que llegás y el que te vas.');
    $('[data-cal]').scrollIntoView({ behavior: 'smooth', block: 'center' }); return;
  }
  const k = await cargarKit();
  if (k?.estadias) {
    k.estadias.abrir({ habitacion: R.suite, llegada: R.llegada, salida: R.salida });
    if (celu()) setTimeout(() => { const d = $('.kit-pop .kit-est__datos'); d && d.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 450);
  }
  else {
    const s = SUITES.find(x => x.id === R.suite);
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(`¡Hola Zen! Quiero reservar la ${s.nombre} del ${corta(R.llegada)} al ${corta(R.salida)}.`)}`, '_blank', 'noopener');
  }
}
function irAReservar(suite) {
  if (suite) elegirSuite(suite);
  $('#reservas').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* =========================================================
   LAS SUITES (como en Booking o Airbnb)
   ========================================================= */
function armarSuites() {
  const grid = $('[data-suites]'); if (!grid) return;
  SUITES.forEach((u, k) => {
    const card = document.createElement('article'); card.className = 'u-card rv'; card.id = `suite-${u.id}`; card.style.setProperty('--d', `${k * 0.1}s`);
    card.dataset.cap = u.cap;
    card.innerHTML = `<div class="carru">
        <span class="carru__tag">${u.tag}</span>
        <span class="carru__cont">1 / ${u.fotos}</span>
        <div class="carru__pista" role="group" aria-roledescription="carrusel" aria-label="Fotos de ${u.nombre}"></div>
        <div class="carru__puntos" aria-hidden="true">${'<i></i>'.repeat(u.fotos)}</div>
        <button type="button" class="carru__fl carru__fl--ant" aria-label="Foto anterior" disabled>‹</button>
        <button type="button" class="carru__fl carru__fl--sig" aria-label="Foto siguiente">›</button>
      </div>
      <div class="u-card__cab"><h3>${u.nombre}</h3><span>${u.capTxt}</span></div>
      <p class="u-card__linea">${u.linea}</p>
      <ul class="u-card__extras">${u.extras.map(x => `<li>${x}</li>`).join('')}</ul>
      <div class="u-card__acc"><button type="button" class="u-card__fotos">Ver las ${u.fotos} fotos</button>
        <button type="button" class="pincel" data-ver-fechas="${u.id}">Ver fechas</button></div>`;
    const pista = $('.carru__pista', card);
    for (let i = 1; i <= u.fotos; i++) pista.append(foto(`img/u/${u.id}-${i}-s.webp`, `${u.nombre}, foto ${i}`, { lazy: true, srcset: `img/u/${u.id}-${i}-s.webp 760w, img/u/${u.id}-${i}-l.webp 1280w`, sizes: '(max-width:719px) 92vw, (max-width:1099px) 46vw, 400px' }));
    const cont = $('.carru__cont', card), puntos = $$('.carru__puntos i', card), ant = $('.carru__fl--ant', card), sig = $('.carru__fl--sig', card);
    const pintar = () => { const i = indice(pista); cont.textContent = `${i + 1} / ${u.fotos}`; puntos.forEach((p, j) => p.classList.toggle('on', j === i)); ant.disabled = i === 0; sig.disabled = i === u.fotos - 1; };
    pintar();
    let raf; pista.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(pintar); }, { passive: true });
    const ir = d => pista.scrollTo({ left: (indice(pista) + d) * pista.clientWidth, behavior: 'smooth' });
    ant.addEventListener('click', () => ir(-1)); sig.addEventListener('click', () => ir(1));
    const abrir = () => !$('[data-visor]').hidden || abrirVisor(Array.from({ length: u.fotos }, (_, i) => ({ s: `img/u/${u.id}-${i + 1}-l.webp`, alt: `${u.nombre}, foto ${i + 1}` })), indice(pista), { titulo: `${u.nombre} · ${u.capTxt}`, texto: u.linea, suite: u.id });
    arrastrable(pista, abrir);
    pista.addEventListener('click', e => { if (!raton && !e.defaultPrevented) abrir(); });
    $('.u-card__fotos', card).addEventListener('click', abrir);
    grid.append(card);
  });
  $$('[data-cuantos]').forEach(b => b.addEventListener('click', () => {
    const on = b.getAttribute('aria-pressed') !== 'true';
    $$('[data-cuantos]').forEach(x => x.setAttribute('aria-pressed', 'false'));
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
    const n = +b.dataset.cuantos;
    $$('.u-card').forEach(c => { const entra = n <= +c.dataset.cap; c.classList.toggle('apagada', on && !entra); c.classList.toggle('marcada', on && entra); });
  }));
}

/* =========================================================
   VISOR DE FOTOS (cada foto entra completa)
   ========================================================= */
let visorPrevio = null, visorFotos = [];
function abrirVisor(fotos, desde = 0, { titulo = '', texto = '', suite = null } = {}) {
  const v = $('[data-visor]'), pista = $('[data-visor-pista]', v); visorFotos = fotos;
  $('[data-visor-tit]', v).textContent = titulo;
  pista.innerHTML = ''; fotos.forEach((f, i) => pista.append(foto(f.s, f.alt, { lazy: Math.abs(i - desde) > 1 })));
  const pie = $('[data-visor-pie]', v); pie.innerHTML = '';
  if (texto) { const p = document.createElement('p'); p.textContent = texto; pie.append(p); }
  if (suite) { const b = document.createElement('button'); b.type = 'button'; b.className = 'pincel pincel--claro'; b.textContent = 'Ver fechas'; b.dataset.verFechas = suite; pie.append(b); }
  visorPrevio = document.activeElement;
  v.hidden = false; html.classList.add('visor-abierto');
  requestAnimationFrame(() => { pista.scrollLeft = desde * pista.clientWidth; contarVisor(); $('[data-visor-x]', v).focus({ preventScroll: true }); });
}
function contarVisor() { const v = $('[data-visor]'), p = $('[data-visor-pista]', v), i = indice(p); $('[data-visor-cont]', v).textContent = `${i + 1} / ${visorFotos.length}`; $('[data-visor-ant]', v).disabled = i === 0; $('[data-visor-sig]', v).disabled = i === visorFotos.length - 1; }
function cerrarVisor() { const v = $('[data-visor]'); if (v.hidden) return; v.hidden = true; html.classList.remove('visor-abierto'); visorPrevio?.focus?.({ preventScroll: true }); }
(function prepararVisor() {
  const v = $('[data-visor]'); if (!v) return; const p = $('[data-visor-pista]', v);
  const ir = d => p.scrollTo({ left: (indice(p) + d) * p.clientWidth, behavior: 'smooth' });
  $('[data-visor-x]', v).addEventListener('click', cerrarVisor);
  $('[data-visor-ant]', v).addEventListener('click', () => ir(-1));
  $('[data-visor-sig]', v).addEventListener('click', () => ir(1));
  let raf; p.addEventListener('scroll', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { contarVisor(); const i = indice(p); $$('.foto img', p).slice(i, i + 2).forEach(im => (im.loading = 'eager')); }); }, { passive: true });
  arrastrable(p);
  document.addEventListener('keydown', e => { if (v.hidden) return; if (e.key === 'Escape') cerrarVisor(); if (e.key === 'ArrowRight') ir(1); if (e.key === 'ArrowLeft') ir(-1); });
})();

/* =========================================================
   WOW: todo esto, sin salir de Zen (todo a la vista)
   ========================================================= */
function armarServicios() {
  const lista = $('#servicios'); if (!lista) return;
  lista.innerHTML = SERV.map((s, k) => `
    <li class="servicio" style="--d:${(k % 4) * 0.12}s">
      <div class="servicio__foto foto${LQIP[s.img] ? ' con-previa' : ''}">${previa(s.img)}<img src="${s.img}" alt="${s.n}" width="560" height="373" loading="lazy" decoding="async"></div>
      <div class="servicio__txt"><span class="servicio__tag${s.cargo ? ' cargo' : ''}">${s.tag}</span><h3>${s.n}</h3><p>${s.p}</p></div>
    </li>`).join('');
  $$('.servicio__foto img', lista).forEach(i => { const f = i.parentElement; const ok = () => f.classList.add('ok'); i.complete && i.naturalWidth ? ok() : (i.onload = ok); });
  const ioS = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('visto'); ioS.unobserve(en.target); } }), { threshold: 0.2 });
  $$('.servicio', lista).forEach(el => ioS.observe(el));
}

/* =========================================================
   LA CASA (galería por lugar)
   ========================================================= */
function armarGaleria() {
  const cats = $('[data-cats]'), mos = $('[data-mosaico]'); if (!cats || !mos) return;
  const lista = c => Array.from({ length: c.n }, (_, i) => ({ s: `img/c/${c.id}-${i + 1}-l.webp`, m: `img/c/${c.id}-${i + 1}-s.webp`, alt: `${c.nombre}, foto ${i + 1}` }));
  const pintar = k => {
    const c = CATS[k], fs = lista(c);
    $$('button', cats).forEach((b, j) => b.setAttribute('aria-selected', j === k ? 'true' : 'false'));
    mos.innerHTML = '';
    const cuantas = celu() ? fs.length : Math.min(5, fs.length);
    mos.dataset.n = cuantas;
    fs.slice(0, cuantas).forEach((f, i) => {
      const el = foto(i === 0 && !celu() ? f.s : f.m, f.alt, { lazy: true });
      el.tabIndex = 0; el.setAttribute('role', 'button'); el.setAttribute('aria-label', `Ver ${f.alt} en grande`);
      const ab = () => abrirVisor(fs, i, { titulo: c.nombre });
      el.addEventListener('click', ab); el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ab(); } });
      mos.append(el);
    });
    const ult = mos.lastElementChild; const mas = document.createElement('span'); mas.className = 'mosaico__mas'; mas.textContent = `Ver las ${c.n} fotos`; ult.append(mas);
    mos.classList.remove('cambia'); void mos.offsetWidth; mos.classList.add('cambia');
    mos.scrollLeft = 0;
  };
  CATS.forEach((c, k) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.setAttribute('role', 'tab'); b.innerHTML = `${c.nombre}<small>${c.n}</small>`; b.addEventListener('click', () => pintar(k)); cats.append(b); });
  pintar(0);
  if (raton && celu()) arrastrable(mos);
  let ancho = celu(); addEventListener('resize', () => { if (celu() !== ancho) { ancho = celu(); const k = $$('button', cats).findIndex(b => b.getAttribute('aria-selected') === 'true'); pintar(Math.max(0, k)); } });
}

/* =========================================================
   INTRO: el ensō se pinta en el propio hero
   ========================================================= */
const pintarEl = (el, d) => { if (!el) return; el.style.setProperty('--d', d + 's'); el.classList.add('listo'); };
async function intro() {
  const primera = $('.hero-a__ventana .hfoto.activa img');
  const carga = Promise.race([Promise.all([document.fonts?.ready, primera && !primera.complete ? new Promise(r => { primera.onload = primera.onerror = r; }) : 0]), espera(2000)]);
  pintarEl($('.hero-a__enso'), 0.05);
  pintarEl($('[data-paso=logo]'), 0.55 * T);
  await carga;
  pintarEl($('.hero-a__ventana .hfoto.activa'), 0.2 * T);
  ['sello', 'lugar', 'h1', 'p', 'cta'].forEach((p, i) => pintarEl($(`[data-paso=${p}]`), (0.5 + i * 0.09) * T));
  await espera((1.6 + 0.9) * 1000 * T);
  html.classList.remove('con-intro');
}
function rotarFotos() {
  const fotos = $$('.hero-a__ventana .hfoto'); let i = 0;
  fotos.slice(1).forEach(f => { f.querySelector('img').loading = 'eager'; });
  setInterval(() => {
    if (document.hidden || window.scrollY > innerHeight) return;
    const ant = fotos[i]; i = (i + 1) % fotos.length; const sig = fotos[i]; const img = sig.querySelector('img');
    const ir = () => {
      fotos.forEach(f => f.classList.remove('arriba', 'cambia'));
      ant.classList.add('sale'); sig.classList.add('activa', 'arriba', 'cambia');
      setTimeout(() => ant.classList.remove('activa', 'sale'), 1250);
    };
    img.complete && img.naturalWidth ? ir() : (img.onload = ir);
  }, 5200);
}

/* =========================================================
   POPUPS, MENÚ, DOCK
   ========================================================= */
let scrollGuardado = 0, abierto = null;
const dock = $('#dock');
function abrirPop(id) {
  const p = $('#' + id); if (!p) return;
  scrollGuardado = window.scrollY; abierto = p; p.hidden = false;
  document.body.style.cssText = `position:fixed;top:-${scrollGuardado}px;left:0;right:0`;
  dock.classList.add('oculto');
  p.querySelector('.cerrar')?.focus({ preventScroll: true });
}
function cerrarPop(irA) {
  if (!abierto) return;
  abierto.hidden = true; abierto = null;
  document.body.style.cssText = ''; window.scrollTo({ top: scrollGuardado, behavior: 'instant' });
  actualizarDock();
  if (irA) { const d = $(irA); d && setTimeout(() => d.scrollIntoView({ behavior: 'smooth' }), 30); }
}
document.addEventListener('click', e => {
  const vf = e.target.closest('[data-ver-fechas]'); if (vf) { e.preventDefault(); cerrarVisor(); irAReservar(vf.dataset.verFechas); return; }
  const vs = e.target.closest('[data-ver-suite]'); if (vs) { e.preventDefault(); $(`#suite-${vs.dataset.verSuite}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
  const a = e.target.closest('[data-abre]'); if (a) { e.preventDefault(); return abrirPop(a.dataset.abre); }
  const c = e.target.closest('[data-cierra]');
  if (c) { const href = c.getAttribute('href'); if (href) e.preventDefault(); return cerrarPop(href); }
  if (abierto && abierto.classList.contains('popup') && e.target === abierto) return cerrarPop();
  const link = e.target.closest('.menu a[href^="#"]'); if (link) { e.preventDefault(); return cerrarPop(link.getAttribute('href')); }
  const ir = e.target.closest('[data-ir-reservar]'); if (ir) { e.preventDefault(); irAReservar(); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') cerrarPop(); });

let heroVisible = true, resVisible = false, yAnt = 0, bajando = false;
function actualizarDock() {
  if (abierto) return;
  const y = window.scrollY; if (Math.abs(y - yAnt) > 6) { bajando = y > yAnt; yAnt = y; }
  const esconder = innerWidth < 1024 ? (heroVisible || resVisible) : (bajando && y > 300);
  dock.classList.toggle('oculto', esconder);
  dock.classList.toggle('sobre', y > 40);
}
new IntersectionObserver(([en]) => { heroVisible = en.intersectionRatio > 0.3; actualizarDock(); }, { threshold: [0, .3, .6] }).observe($('#inicio'));
new IntersectionObserver(([en]) => { resVisible = en.isIntersecting; actualizarDock(); }, { threshold: 0.1 }).observe($('.res__pie'));
addEventListener('scroll', () => requestAnimationFrame(actualizarDock), { passive: true });

/* ---------- mapa: se carga al acercarse ---------- */
const mapa = $('[data-mapa]');
let mapaPuesto = false;
const ponerMapa = () => {
  if (mapaPuesto || !mapa) return; mapaPuesto = true;
  const f = document.createElement('iframe');
  f.src = mapa.dataset.mapa; f.title = 'Mapa: Zen Boutique Apart Hotel, Playa Anaconda, La Paloma'; f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade';
  f.onload = () => $('.mapa__cargando', mapa)?.remove();
  mapa.append(f);
};
if (mapa) new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); ponerMapa(); } }, { rootMargin: '600px' }).observe(mapa);

/* ---------- arranque ---------- */
const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('visto'); io.unobserve(en.target); } }), { threshold: 0.15 });
lqipListo.then(() => {
  armarReserva(); armarSuites(); armarServicios(); armarGaleria();
  $$('.rv').forEach(el => io.observe(el));
});
actualizarDock();
if (html.classList.contains('con-intro')) intro().catch(() => html.classList.remove('con-intro')).finally(rotarFotos);
else rotarFotos();
