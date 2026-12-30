/* Marijo Castillo Alta Costura. Sin dependencias.
   Un solo oyente de scroll; solo se tocan transform, opacity y clip-path. */
(() => {
const R = document.documentElement, $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), t = (p, a, b) => cl((p - a) / (b - a)), mix = (a, b, k) => a + (b - a) * k, su = k => k * k * (3 - 2 * k), sale = k => 1 - Math.pow(1 - k, 3);
const EJE = .448, C = window.MARIJO || {}, T = JSON.parse($('#textos').textContent), RAIZ = R.dataset.raiz, IDI = R.dataset.idioma;
const quieto = () => R.classList.contains('quieto');
matchMedia('(prefers-reduced-motion:reduce)').addEventListener('change', () => location.reload());

/* escribe solo si cambio */
const tr = (e, s) => { if (e._t !== s) { e._t = s; e.style.transform = s } };
const op = (e, o) => { o = o.toFixed(3); if (e._o !== o) { e._o = o; e.style.opacity = o } };
const cp = (e, s) => { if (e._c !== s) { e._c = s; e.style.clipPath = s } };
const ver = (e, v) => { if (e._v !== v) { e._v = v; e.style.visibility = v ? '' : 'hidden' } };

let W, V, movil, y = scrollY, sy = scrollY, esc = [], raf = 0, t0 = 0;
const arriba = e => { let n = 0; while (e) { n += e.offsetTop; e = e.offsetParent } return n };

/* ---------- escenas: cada una mide una vez y pinta con el scroll ---------- */
const def = [];
const vp = $('#vp'), vids = $$('video.v'), pb = $('.pausa-b'), grano = $('.grano'), tactil = matchMedia('(max-width:820px),(pointer:coarse)'), corto = matchMedia('(orientation:landscape) and (max-height:500px)'); let parado = false;
const tapa = (v, si) => { if (v && v._tapado !== si) { v._tapado = si; turno() } };
vids.forEach(v => { if (v.closest('.por-s')) v._tapado = true });
const escena = (sel, hace) => $$(sel).forEach(e => { const pinta = hace(e); def.push({ e, pinta }) });

// 1 · portada: primero sale el texto, despues la hoja de papel entra pareja hasta la aguja. Un gesto por vez.
escena('[data-por]', e => {
  const pan = $('.por-pan', e), z = $('.por-z', e), ag = $('.por-a', e), s = $$('.por-s', e), sv = s.map(x => x.firstElementChild), fr = $$('.por-frases .fr', e), tx = $('.por-tx', e), gr = $('.grano', e);
  return p => {
    const o0 = 1 - t(p, .01, .075), c = su(t(p, .06, .25));
    op(tx, o0); tr(tx, `translate3d(0,${(-(1 - o0) * V * .04).toFixed(1)}px,0)`); tx.inert = o0 < .1; ver(tx, o0 > 0); ver(gr, p < .5);
    if (movil) { cp(pan, c <= 0 ? 'none' : `inset(0 0 ${(c * V * .4).toFixed(1)}px 0)`); tr(ag, `translate3d(0,${(-V * (.6 + c * .6)).toFixed(1)}px,0)`) }
    else cp(pan, c <= 0 ? 'none' : `inset(0 0 0 ${(c * innerWidth * EJE).toFixed(1)}px)`);
    tr(z, `scale(${mix(1, 1.1, t(p, 0, .5)).toFixed(4)})`);
    [[.34, .46], [.55, .66], [.78, .88]].forEach(([a, b], i) => {
      const k = su(t(p, a, b)); cp(s[i], `inset(${((1 - k) * 100).toFixed(2)}% 0 0 0)`); ver(s[i], k > 0);
      tr(sv[i], `translate3d(0,${((1 - k) * 16).toFixed(2)}%,0) scale(1.06)`);
    });
    const ks = [[.34, .46], [.55, .66], [.78, .88]].map(([a, b]) => su(t(p, a, b))), tel = tactil.matches;
    tapa(vp, tel && ks[0] > 0);
    sv.forEach((v, i) => tapa(v, ks[i] <= 0 || (ks[i + 1] || 0) >= (tel ? .01 : 1)));
    const o = [t(p, .24, .3) * (1 - t(p, .49, .53)), t(p, .54, .59) * (1 - t(p, .74, .77)), t(p, .78, .83)];
    fr.forEach((x, i) => { op(x, o[i]); ver(x, o[i] > 0) });
  };
});

// firma: se escribe de izquierda a derecha
escena('[data-firma]', e => (p, d) => cp(e, `inset(-5% ${((1 - su(t(d.r, -.42, .12))) * 100).toFixed(2)}% -5% 0)`));
// frase grande, palabra por palabra
$$('[data-pal]').forEach(e => { e.innerHTML = e.textContent.trim().split(/\s+/).map(w => `<span>${w}</span>`).join(' ') });
escena('[data-pal]', e => { const w = $$('span', e); return (p, d) => w.forEach((x, i) => { const k = t(d.r, -.46 + i * .055, -.24 + i * .055); op(x, mix(.12, 1, k)); tr(x, `translate3d(0,${((1 - sale(k)) * .32).toFixed(3)}em,0)`) }) });
// hilo que baja
escena('[data-hilo]', e => (p, d) => cp(e, `inset(0 0 ${((1 - t(p, -.1, .95)) * 100).toFixed(2)}% 0)`));

// 3 · la aguja dibuja y la linea pasa a hilo
escena('[data-bo]', e => {
  const lap = $('.lap', e), dibs = $$('.dib', e), agu = $('.agu', e), hilo = $('.hilo', e), pie = $('.pie', e), ca = $('.corre.a', e), cb = $('.corre.b', e), fr = $$('.fr', e); let dH, aH;
  const f = pr => {
    const acostado = corto.matches, tope = movil ? 6 : 62;
    const p = cl(pr), d = t(pr, movil ? -.1 : -.2, .5), s = t(p, .5, .62), w = su(t(p, .56, .76)), k = su(d);
    const a0 = acostado ? tope : movil ? V * .27 : V * .1, a1 = acostado ? tope : movil ? V * .27 : V * .93 - dH, top = mix(a0, a1, k), pun = mix(a0 + (movil ? 0 : V * .02), a1 + dH, k), sal = pun + s * V * .62;
    const z = movil || acostado ? 1 : mix(1, V * .84 / dH, w), ty = movil || acostado ? top : mix(top, V * .105, w); dibs.forEach(x => tr(x, `translate3d(0,${ty.toFixed(1)}px,0) scale(${z.toFixed(4)})`));
    const al = V * (movil ? .08 : .13) * (1 - t(d, .9, 1));
    cp(lap, d >= 1 ? 'none' : `polygon(0 0,100% 0,100% ${(pun - al).toFixed(1)}px,44.8% ${pun.toFixed(1)}px,0 ${(pun - al).toFixed(1)}px)`);
    tr(agu, `translate3d(0,${(sal - aH).toFixed(1)}px,0)`); tr(hilo, `scaleY(${cl((sal - aH * .97) / V).toFixed(4)})`);
    const x = mix(W * 1.04, W * EJE, w).toFixed(1); tr(ca, `translate3d(${x}px,0,0)`); tr(cb, `translate3d(${-x}px,0,0)`);
    const o = [t(pr, movil ? -.1 : -.06, 0) * (1 - t(p, .22, .25)), t(p, .27, .3) * (1 - t(p, .55, .58)), t(p, .72, .77)]; fr.forEach((q, i) => op(q, o[i])); op(pie, t(p, .27, .3));
  };
  f.mide = () => { dH = dibs[0].offsetHeight; aH = agu.offsetHeight }; return f;
});

// 4 · una foto a sangre que se abre desde la aguja
escena('[data-ran]', e => {
  const m = $('.ran-m', e), i = $('img', e), a = $('.agu-f', e);
  return p => { const k = su(t(p, -.5, .62)); cp(m, k >= 1 ? 'none' : `inset(0 ${((1 - k) * 55).toFixed(2)}% 0 ${((1 - k) * 44.6).toFixed(2)}%)`); tr(i, `scale(${mix(1.3, 1, sale(t(p, -.5, 1))).toFixed(4)})`); tr(a, `translate3d(0,${(-t(p, -.2, .7) * 112).toFixed(2)}%,0)`) };
});
// tira horizontal fija
escena('[data-tira]', e => {
  const n = $('.tira-in', e), h = $('.tira-h', e), im = $$('.t img', e); let L = 0;
  const f = p => { if (movil) return; const k = cl(p); tr(n, `translate3d(${(-L * k).toFixed(1)}px,0,0)`); tr(h, `scaleX(${k.toFixed(4)})`); im.forEach((x, i) => tr(x, `translate3d(${mix(-6, 6, cl(k * 1.5 - i * .06)).toFixed(2)}%,0,0)`)) };
  f.antes = () => { if (movil) { e.style.height = ''; n._t = null; n.style.transform = ''; im.forEach(x => { x._t = null; x.style.transform = '' }); return } L = n.offsetWidth - W; e.style.height = (L * 1.08 + V) + 'px' };
  // con el teclado, la foto enfocada entra en pantalla
  e.addEventListener('focusin', ev => { if (movil || quieto()) return; const g = ev.target.closest('.t,.hist'); if (g) scrollTo(0, arriba(e) + cl((g.offsetLeft - W * .2) / L) * (e.offsetHeight - V)) });
  return f;
});
escena('[data-hoja]', e => { const n = e.firstElementChild; let D = 0; const f = (p, d) => tr(n, `translate3d(${(-D * t(d.r, -.6, .6)).toFixed(1)}px,0,0)`); f.mide = () => { D = Math.min(Math.max(0, n.offsetWidth - W), W * (movil ? .3 : .42)) }; return f });
escena('[data-pausa]', e => { const m = $('.pausa-m', e); return (p, d) => tr(m, `translate3d(0,${(cl(d.r, -1, 1) * 5).toFixed(2)}%,0) scale(${mix(1.14, 1, t(d.r, -1, .4)).toFixed(4)})`) });

// 6 · proceso
escena('[data-pro]', e => {
  const m = $$('.pro-m', e), li = $$('.pro-l li', e), h = $('.pro-h', e), a = $('.pro-a', e), g = $('.pro-g', e); let pos = [], g0, gH, aH;
  const f = () => { const c = sy + V * (movil ? .82 : .62) - g0; let n = 0; pos.forEach((q, i) => { if (c > q) n = i }); if (f.n !== n) { f.n = n; m.forEach((x, i) => { x.classList.toggle('ya', i <= n); if (x.firstElementChild.tagName === 'VIDEO') tapa(x.firstElementChild, !movil && i !== n) }) }
    if (!movil) { const l = cl(sy + V * .6 - g0, 0, gH); tr(h, `scaleY(${(Math.max(0, l - aH * .97) / gH).toFixed(4)})`); tr(a, `translate3d(0,${(l - aH).toFixed(1)}px,0)`); op(a, t(l, 0, aH)) } };
  f.mide = () => { g0 = arriba(g); gH = g.offsetHeight; aH = a.offsetHeight; pos = li.map(x => arriba(x) - g0) }; return f;
});
escena('[data-cit]', e => { const i = $('.cit-m img', e); return (p, d) => tr(i, `scale(${mix(1.16, 1, t(d.r, -1, .1)).toFixed(4)})`) });

/* fotos sueltas: tres planos y la foto que se desliza en su marco */
const fotos = $$('figure.f,.s-a,.s-b,.s-c').map(e => ({ e, i: $('.m img', e), v: +e.dataset.v || 0, d: !e.classList.contains('f') }));
const avance = $('.avance');

function mide() {
  W = R.clientWidth; V = innerHeight; movil = W <= 820;
  if (quieto()) return;
  V = ($('.fija') || { offsetHeight: innerHeight }).offsetHeight; // no salta cuando el telefono esconde su barra
  def.forEach(d => d.pinta.antes && d.pinta.antes());
  esc = def.map(d => { d.pinta.mide && d.pinta.mide(); return { ...d, y: arriba(d.e), h: d.e.offsetHeight } });
  fotos.forEach(f => { f.y = arriba(f.e); f.h = f.e.offsetHeight });
  mide.t = R.scrollHeight - V; pinta();
}
function pinta() {
  esc.forEach(d => {
    if (sy < d.y - V * 1.15 || sy > d.y + d.h + V * .15) return;
    const pr = (sy - d.y) / Math.max(1, d.h - V);
    d.r = (sy + V / 2 - (d.y + d.h / 2)) / V;
    d.pinta(d.h > V * 1.3 ? pr : (sy - d.y + V) / (d.h + V), d);
  });
  fotos.forEach(f => {
    const r = (sy + V / 2 - (f.y + f.h / 2)) / V, cerca = Math.abs(r) < .5 + f.h / V / 2 + .25;
    if (f.c !== cerca) { f.c = cerca; f.e.classList.toggle('cerca', cerca && f.v !== 0) }
    if (!cerca) return;
    const a = cl(r, -1.1, 1.1);
    if (f.v) tr(f.e, `translate3d(0,${(a * f.v * V * (movil ? .45 : 1.2)).toFixed(1)}px,0)`);
    if (f.i && !f.d) tr(f.i, `translate3d(0,${(a * 5.6).toFixed(2)}%,0)`);
  });
  tr(avance, `scaleY(${cl(sy / mide.t).toFixed(4)})`);
}
/* la inercia: la escena persigue al scroll, el scroll nunca se toca */
function paso(n) { const dt = Math.min(64, n - (t0 || n - 16)); t0 = n; const d = y - sy; sy = Math.abs(d) < .4 || Math.abs(d) > V * 4 ? y : sy + d * (1 - Math.exp(-dt / (movil ? 45 : 85))); pinta(); if (sy !== y) raf = requestAnimationFrame(paso); else { raf = 0; t0 = 0 } }
const cab = $('#cab'); let ya = scrollY;
/* reservar: aparece despues de la portada y se va cuando ya hay otro boton igual (o el contacto) a la vista */
const cta = $('#cta'), otros = new Set(), aqui = !!$('#pedido');
if (!aqui) {
  const quiere = [...new Set($$('main a[href*="vestido="]').map(a => a.getAttribute('href')))]; if (quiere.length === 1) cta.href = quiere[0];
  const oc = new IntersectionObserver(l => { l.forEach(x => otros[x.isIntersecting ? 'add' : 'delete'](x.target)); boton() }); const igual = a => a.textContent.trim() === cta.textContent.trim(); $$('main a').filter(igual).forEach(e => oc.observe(e));
  if (innerWidth <= 820) $$('main a.bot,main .acc,.idx,#contacto,.fin').forEach(e => oc.observe(e));
  R.style.setProperty('--cta', cta.offsetWidth + 'px');
}
function boton() { if (aqui) return; const va = y > V * .9 && !otros.size; R.classList.toggle('con-cta', va); cta.classList.toggle('va', va) }
function cabeza() { boton(); if (y < V * .4 || innerWidth > 820) { cab.classList.remove('fuera'); ya = y } else if (Math.abs(y - ya) > 6) { cab.classList.toggle('fuera', y > ya); ya = y } }
addEventListener('scroll', () => { y = scrollY; cabeza(); if (!quieto() && !raf) raf = requestAnimationFrame(paso) }, { passive: true });

/* ---------- entradas ---------- */
const io = new IntersectionObserver(l => l.forEach(x => { if (x.isIntersecting) { x.target.classList.add('ve'); io.unobserve(x.target) } }), { rootMargin: '0px 0px -9% 0px' });
$$('.sube:not(.tarde),figure.f,.con-f').forEach(e => io.observe(e));

/* ---------- videos: se cargan cerca y corren solo a la vista ---------- */
const todos = [...(vp ? [vp] : []), ...vids];
/* las capas que se abren con recorte no se miden solas: valen lo que vale su escena (si estan tapadas ya lo dice _tapado) */
const base = v => (v.closest('.por-s') && vp) || (!movil && v.closest('.pro-s') && vids.find(x => x.closest('.pro-s'))) || v, aLaVista = v => base(v)._ve || 0;
function turno() {
  let l = todos.filter(v => !parado && (v === vp || !quieto()) && !v._tapado && aLaVista(v) > .05 && !R.classList.contains('con-menu'));
  if (tactil.matches && l.length > 1) l = [l.reduce((a, b) => aLaVista(b) > aLaVista(a) ? b : a)];
  todos.forEach(v => { if (!l.includes(v)) { if (!v.paused) v.pause() } else if (v.paused) v.play().catch(e => { if (v === vp && e.name === 'NotAllowedError') R.classList.add('sin-auto') }) });
}
/* si el telefono no deja arrancar solo (ahorro de bateria), arranca con el primer toque */
['touchend', 'click'].forEach(n => addEventListener(n, () => turno(), { passive: true }));
/* cuanto de cada video esta a la vista */
const iv = new IntersectionObserver(x => { x.forEach(q => { q.target._ve = q.isIntersecting ? q.intersectionRect.height / Math.min(q.boundingClientRect.height || 1, innerHeight) : 0 }); turno() }, { threshold: [0, .1, .25, .4, .55, .7, .85, 1] });
const cerca = new IntersectionObserver(x => x.forEach(q => { const v = q.target; if (q.isIntersecting && v.dataset.src) { v.src = v.dataset.src; delete v.dataset.src; turno() } }), { rootMargin: '25% 0px' });
vids.forEach(v => { cerca.observe(v); iv.observe(v) });
if (vp) {
  vp.src = `${RAIZ}video/portada-${matchMedia('(max-aspect-ratio:1/1)').matches ? 'alto' : 'ancho'}.mp4?v=${vp.dataset.v}`; vp._ve = true;
  vp.addEventListener('playing', () => { vp.classList.add('va'); R.classList.remove('sin-auto') }); iv.observe(vp);
  const rotulo = () => { pb.setAttribute('aria-pressed', parado); pb.firstElementChild.textContent = parado ? T.por.reproducir : T.por.pausar; grano.classList.toggle('va', !parado) };
  pb.addEventListener('click', () => { parado = !parado; if (vp.preload === 'none') vp.preload = 'auto'; rotulo(); turno() }); rotulo();
}

/* ---------- entrada del logo: la aguja sube, salen los filetes, se escriben las letras ---------- */
function entrada() {
  const caja = $('.por-logo'), sec = $('.por'), tit = $('.tarde'), listo = () => { sec.classList.add('listo'); tit.classList.add('ve') };
  if (quieto()) return listo();
  let vista1; try { vista1 = sessionStorage.getItem('entrada'); sessionStorage.setItem('entrada', '1') } catch {}
  if (vista1 || scrollY > 40 || location.hash) { caja.style.display = 'none'; return listo() }
  const s = $('#logo'), ag = $('#aguja', s), md = $('#media', s), fi = $$('.f', s), ci = $('#cir'), cd = $('#cdr'), grande = $('.por-a'); if (md) md.style.display = 'none'; $('path', ag).setAttribute('class', 'de');
  const le = $$('.l', s).map(e => ({ e, i: +e.dataset.i, p: $('#k' + e.dataset.i + ' path') })), out = k => 1 - Math.pow(1 - k, 4), io3 = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
  const cuadro = q => {
    ag.setAttribute('transform', `translate(0 ${mix(5200, 0, out(t(q, .05, .95))).toFixed(1)})`);
    fi.forEach((e, j) => { const iz = e.classList.contains('i'), w = iz ? 3001.5 : 3704.5, k = out(t(q, .5 + (j % 2 ? 0 : .1), 1.4)); e.setAttribute('width', Math.max(.01, w * k)); e.setAttribute('x', iz ? 3648.5 - w * k : 3648.5) });
    le.forEach(({ e, i, p }) => { const n = i < 6 ? 5 - i : i - 6, a = .65 + n * (i < 6 ? .085 : .066), k = io3(t(q, a, a + .7)); p.setAttribute('stroke-dashoffset', 1 - k); e.style.visibility = k > 0 ? 'visible' : 'hidden'; k >= 1 ? e.removeAttribute('mask') : e.setAttribute('mask', `url(#k${i})`) });
    const z = out(t(q, 1.45, 2.1)); ci.setAttribute('x', 3610 - 680 * z); ci.setAttribute('width', 680 * z); cd.setAttribute('width', 1150 * z);
  };
  let a = 0, fin = false; const DUR = 2.15; cuadro(0); grande.animate([{ clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0 0 0 0)' }], { duration: 1500, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' });
  const sigue = n => {
    if (fin) return; a ||= n; const q = (n - a) / 1000;
    if (q >= DUR + .45 || scrollY > 30) { fin = true; cuadro(DUR); caja.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 480, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' }).finished.then(() => caja.style.display = 'none'); setTimeout(listo, 260); return }
    cuadro(Math.min(q, DUR)); requestAnimationFrame(sigue);
  };
  requestAnimationFrame(sigue);
}

/* ---------- indice: la foto cambia con el cursor, con el teclado o con el scroll ---------- */
const vista = $('.vista');
if (vista) {
  const s = $$('span', vista), as = $$('.idx a'); let u = -1, z = 1, tope = 0;
  const pon = n => { if (n === u) return; s.forEach((q, i) => { if (i !== u && i !== n) q.classList.remove('ya') }); s[n].style.transition = 'none'; s[n].classList.remove('ya'); s[n].offsetWidth; s[n].style.transition = ''; s[n].style.zIndex = ++z; s[n].classList.add('ya'); u = n };
  as.forEach((a, n) => { const f = () => { tope = performance.now(); pon(n) }; a.addEventListener('pointerenter', e => e.pointerType !== 'touch' && f()); a.addEventListener('focus', f) });
  pon(0);
  const oi = new IntersectionObserver(l => l.forEach(x => { if (x.isIntersecting && performance.now() - tope > 900) pon(as.indexOf(x.target)) }), { rootMargin: '-46% 0px -46% 0px' }); as.forEach(a => oi.observe(a));
}

/* ---------- visor ---------- */
const vi = $('#visor'), bodas = JSON.parse($('#bodas').textContent), im = $('#vi-i'), datos = {}; let lista = [], k = 0, origen;
$$('a[data-foto]').forEach(a => { const g = $('img', a); datos[a.dataset.foto] ||= { src: a.getAttribute('href'), alt: g.alt, w: g.getAttribute('width'), h: g.getAttribute('height') } });
const cual = f => Object.keys(bodas).find(b => bodas[b].includes(f));
function muestra(n, de = 0) {
  k = (n + lista.length) % lista.length; const d = datos[lista[k]]; im.style.setProperty('--de', de * 26 + 'px'); im.removeAttribute('src'); im.width = d.w; im.height = d.h; im.alt = d.alt; im.src = d.src; im.style.animation = 'none'; im.offsetWidth; im.style.animation = '';
  $('#vi-n').textContent = `${k + 1} ${T.de} ${lista.length}`; const s = datos[lista[(k + 1) % lista.length]]; new Image().src = s.src;
}
function abre(f, t, n, o) { const x = f[n]; lista = f.filter(q => datos[q]); n = Math.max(0, lista.indexOf(x)); origen = o; $('#vi-t').textContent = t; vi.showModal(); R.style.overflow = 'hidden'; muestra(n); $('.vi-s').focus() }
document.addEventListener('click', e => {
  const a = e.target.closest('a[data-foto]'), b = e.target.closest('[data-abre]');
  if (a && !e.ctrlKey && !e.metaKey && !e.shiftKey) { const f = a.dataset.foto, bo = cual(f); e.preventDefault(); bo ? abre(bodas[bo], T.bodas[bo].n, bodas[bo].indexOf(f), a) : abre([f], '', 0, a) }
  if (b) abre(bodas[b.dataset.abre], T.bodas[b.dataset.abre].n, 0, b);
});
$('.vi-a').onclick = () => muestra(k - 1, -1); $('.vi-s').onclick = () => muestra(k + 1, 1); $('.vi-x').onclick = () => vi.close();
vi.addEventListener('close', () => { R.style.overflow = ''; origen && origen.focus({ preventScroll: true }) });
vi.addEventListener('keydown', e => { if (e.key === 'ArrowRight') muestra(k + 1, 1); if (e.key === 'ArrowLeft') muestra(k - 1, -1); if (e.key === 'Home') muestra(0, -1); if (e.key === 'End') muestra(lista.length - 1, 1) });
let px = null; vi.addEventListener('pointerdown', e => px = e.clientX); vi.addEventListener('pointerup', e => { if (px === null || e.target.closest('button')) return; const d = e.clientX - px; px = null; if (Math.abs(d) > 45) muestra(k + (d < 0 ? 1 : -1), d < 0 ? 1 : -1); else if (e.target.tagName === 'FIGURE') vi.close() }); im.draggable = false;

/* ---------- menu ---------- */
const mb = $('.menu-b'), me = $('#menu'), menu = a => { me.hidden = !a; mb.setAttribute('aria-expanded', a); mb.textContent = a ? T.menu.cerrar : T.menu.abrir; R.classList.toggle('con-menu', a); R.style.overflow = a ? 'hidden' : ''; $('#contenido').inert = a; turno() };
mb.onclick = () => menu(me.hidden); me.addEventListener('click', e => { if (e.target.closest('a')) menu(false) }); addEventListener('keydown', e => { if (e.key === 'Escape' && !me.hidden) { menu(false); mb.focus() } });

/* ---------- cita: valida, arma el mensaje y lo abre en WhatsApp o en el correo. Nada se guarda ni se manda a otro lado ---------- */
const fo = $('#pedido'); if (fo) {
const pide = T.bodas[new URLSearchParams(location.search).get('vestido')], saludo = pide ? pide.m : ''; if (pide) { const e = $('#elegido'); e.textContent = T.cita.elegido.replace('{x}', () => pide.n); e.hidden = false }
const est = $('#estado'), num = C.telefono.replace(/\D/g, ''), correoOk = s => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s), pon1 = (s, x) => s.replace('{x}', () => x);
const falta = (i, s) => { $('#e-' + i.id).textContent = s; s ? i.setAttribute('aria-invalid', 'true') : i.removeAttribute('aria-invalid'); return s ? i : null };
const revisa = { nombre: v => v ? '' : T.cita.error_nombre, whatsapp: v => !v ? T.cita.error_whatsapp : v.replace(/\D/g, '').length < 7 ? T.cita.error_whatsapp_corto : '', correo: v => !v || correoOk(v) ? '' : T.cita.error_correo, fecha: v => v ? '' : T.cita.error_fecha };
Object.keys(revisa).forEach(n => { const c = fo.elements[n]; c.addEventListener('input', () => { if (c.hasAttribute('aria-invalid') && !revisa[n](c.value.trim())) falta(c, '') }); c.addEventListener('change', () => c.value.trim() && falta(c, revisa[n](c.value.trim()))) });
function mensaje() {
  const v = n => (fo.elements[n].value || '').trim(), M = T.mensaje, l = (n, x = v(n)) => x ? [pon1(M[n], x)] : [], ce = v('ceremonia');
  return [[saludo || M.saludo], [...l('nombre'), ...l('whatsapp'), ...l('correo')], [...l('fecha'), ...l('lugar'), ...(ce && ce !== 'no_se' ? l('ceremonia', T.cita[ce].toLowerCase()) : []), ...l('vestido')]].map(b => b.join('\n')).join('\n\n');
}
function envia(porCorreo) {
  const mal = Object.keys(revisa).map(n => falta(fo.elements[n], revisa[n](fo.elements[n].value.trim()))).filter(Boolean);
  if (mal.length) { est.textContent = T.cita.errores; mal[0].focus(); return }
  const m = encodeURIComponent(mensaje()); $('#nota').textContent = porCorreo ? T.cita.nota_correo : T.cita.nota;
  if (porCorreo) { est.textContent = ''; location.href = `mailto:${C.correo}?subject=${encodeURIComponent(T.mensaje.asunto)}&body=${m.replace(/%0A/g, '%0D%0A')}`; return }
  est.textContent = T.cita.no_abrio.replace('{telefono}', C.telefono); open(`https://wa.me/${num}?text=${m}`, '_blank', 'noopener');
}
fo.addEventListener('submit', e => { e.preventDefault(); envia(false) }); $('#envia-correo').onclick = () => envia(true);
}

/* ---------- contacto: copiar ---------- */
$$('[data-copia]').forEach(b => b.addEventListener('click', async () => {
  let ok = true; try { await navigator.clipboard.writeText(b.dataset.copia) } catch { const x = document.createElement('textarea'); x.value = b.dataset.copia; x.style.cssText = 'position:fixed;opacity:0'; document.body.append(x); x.select(); try { ok = document.execCommand('copy') } catch { ok = false } x.remove(); b.focus() }
  b.textContent = ok ? T.contacto.copiado : T.contacto.a_mano; b.classList.toggle('ya', ok); clearTimeout(b._r); b._r = setTimeout(() => { b.textContent = T.contacto.copiar; b.classList.remove('ya') }, 2200);
}));

/* ---------- idiomas: cambia de pagina en el mismo lugar y recuerda la eleccion (solo el codigo del idioma, en este navegador) ---------- */
const guarda = (s, k, v) => { try { v === undefined ? s.removeItem(k) : s.setItem(k, v) } catch {} }, saca = (s, k) => { try { return s.getItem(k) } catch { return null } };
const cambia = c => { guarda(localStorage, 'idioma', c); const l = $$('main>section[id]').filter(s => arriba(s) <= y + V * .3).pop(); if (l && y > 60) guarda(sessionStorage, 'lugar', JSON.stringify([l.id, (y - arriba(l)) / l.offsetHeight])) };
document.addEventListener('click', e => { const a = e.target.closest('a[data-idi]'); if (a) cambia(a.dataset.idi) });
const elegido = saca(localStorage, 'idioma'), aviso = $('#aviso');
if (elegido && elegido !== IDI && IDI === 'es' && T.aviso[elegido] && !document.referrer.startsWith(location.origin) && !location.hash) { location.replace($(`.idi a[data-idi=${elegido}]`).getAttribute('href') + location.search); return }
if (!elegido) {
  const n = (navigator.languages || [navigator.language]).map(l => l.slice(0, 2).toLowerCase()).find(l => l === IDI || T.aviso[l]);
  if (n && n !== IDI) { const [a, b] = aviso.children; a.textContent = T.aviso[n][0]; a.lang = n; a.dataset.idi = n; a.href = $(`.idi a[data-idi=${n}]`).getAttribute('href'); b.textContent = T.aviso[n][1]; b.lang = n; b.onclick = () => { guarda(localStorage, 'idioma', IDI); aviso.hidden = true }; let ido = false; const ve = () => aviso.hidden = ido || y > V * .5; b.addEventListener('click', () => ido = true); setTimeout(() => { ve(); addEventListener('scroll', ve, { passive: true }) }, quieto() ? 0 : 3400) }
}
const vuelve = () => { const g = saca(sessionStorage, 'lugar'); if (!g) return; guarda(sessionStorage, 'lugar'); try { const [id, f] = JSON.parse(g), s = document.getElementById(id); if (s) scrollTo({ top: arriba(s) + f * s.offsetHeight, behavior: 'instant' }) } catch {} };

/* ---------- arranque ---------- */
const todo = () => { mide(); cabeza() };
let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(todo, 120) }); addEventListener('load', todo); document.fonts && document.fonts.ready.then(todo);
$$('details').forEach(d => d.addEventListener('toggle', todo)); new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(todo, 160) }).observe(document.body);
todo(); vuelve(); y = sy = scrollY; todo(); if (vp) entrada(); R.classList.add('lista');
})();
