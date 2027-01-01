function AppsLuces(seccion, TEXTOS, opciones) {
'use strict';
const TAPA = !!(opciones && opciones.tapa), CAJAS = (opciones && opciones.cajas) || null;
const caja = (t, L, x, y, w, h, s, o = 1) => { if (!CAJAS) return; const a = pr(L, x, y), b = pr(L, x + w, y + h), c = pr(L, x + w, y), d = pr(L, x, y + h); CAJAS.push({ t, s, a: ctx.globalAlpha * o, x0: Math.min(a[0], d[0]), x1: Math.max(b[0], c[0]), y0: Math.min(a[1], c[1]), y1: Math.max(b[1], d[1]) }); };
const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), sm = (a, b, x) => { x = lim((x - a) / (b - a)); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k;
const LILA = '214,208,255', ANCHA = '117,122,250', CLARO = '236,232,255', AMBAR = '246,182,86', VID = 'rgba(9,9,15,.93)', FOCO = 1500;
const VERDE = '92,214,140', ROJO = '240,112,100', PREG = '200,186,255', GRIS = '161,161,174', TINTA = '18,15,33';
const MODELO = ['255,255,255', '200,186,255', '143,119,223'];
const QUIETA = { k: 1, cx: 0, cy: 0, ox: 0, oy: 0 }, RECURSOS = (opciones && opciones.recursos) || 'familia/', ARCHIVOS = ['dinero.svg', 'agentes.svg', 'codigo.svg'];
const CH = /^\*?(\S+)\s+([^*]*)\*?\s*(.*)$/.exec(TEXTOS.finanzas.pregunta) || [0, TEXTOS.finanzas.pregunta, '', ''], MONTO = CH[1], SIGUE = [CH[2].trim(), CH[3].trim()];
let W = 0, H = 0, dpr = 1, G = null, FUENTE = 'sans-serif', fija, lienzo, ctx, lamp, imgs, origen = null, CAM = QUIETA, VEL = 1, META = [0, 0, 5];
const alfa = v => { ctx.globalAlpha = v * VEL; };
const api = { viva: false, prepara, mide, pinta };
const CSS = `
.al { position: relative; color: #a1a1ae; }
.al *, .al *::before, .al *::after { box-sizing: border-box; }
.al canvas { display: block; }
:where(.al-anima) { height: 320vh; height: 320svh; }
.al-anima .al-fija { position: sticky; top: 0; height: 100vh; height: 100svh; overflow: hidden; }
.al-anima canvas { position: absolute; left: 0; top: 0; width: 100%; height: 100%; }
.al-icono { position: absolute; left: 0; top: 0; visibility: hidden; pointer-events: none; border-radius: 22.5%; box-shadow: 0 0 0 1px rgb(214 208 255 / .2); }
.al-lamp { position: absolute; left: 0; top: 0; width: 100vmax; height: 100vmax; margin: -50vmax 0 0 -50vmax; pointer-events: none; will-change: transform;
  background: radial-gradient(closest-side, rgb(117 122 250 / .24), rgb(117 122 250 / .085) 42%, rgb(117 122 250 / 0) 72%); }
.al-quieta { padding: clamp(56px, 12vh, 140px) clamp(22px, 6.6vw, 96px); }
.al-q-frase { margin: 0 0 clamp(36px, 7vh, 72px); max-width: 24em; font-size: clamp(24px, 3vw, 44px); line-height: 1.16; font-weight: 600; letter-spacing: -.025em; color: #787886; }
.al-q-frase b { font-weight: inherit; color: #fff; }
.al-q-frase span { display: block; }
.al-q-fila { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(24px, 4vw, 56px); margin: 0; padding: 0; list-style: none; }
.al-q-fila p { margin: 16px 0 0; max-width: 18em; font-size: clamp(16px, 1.3vw, 19px); line-height: 1.3; font-weight: 600; letter-spacing: -.015em; color: #a1a1ae; }
.al-q-fila .al-icono { position: static; visibility: visible; display: block; width: clamp(64px, 7vw, 96px); height: auto; }
.al-papel { display: none; }
@media (max-width: 700px) { .al-q-fila { grid-template-columns: 1fr; } }
`;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const img = i => `<img class="al-icono" src="${esc(opciones && opciones.ruta ? opciones.ruta(ARCHIVOS[i]) : RECURSOS + ARCHIVOS[i])}" alt="${esc(TEXTOS.alt[i])}" width="100" height="100">`;
function llana() {
  const lineas = [TEXTOS.finanzas.que, TEXTOS.agentes.resumen, TEXTOS.codigo.que];
  return `<h2 class="al-q-frase">${esc(TEXTOS.frase).replace(/ ((?:and|y) )?\*([^*]+)\*([.,;]?)/g, ' <span>$1<b>$2$3</b></span>')}</h2><ul class="al-q-fila">${lineas.map((l, i) => `<li>${img(i)}<p>${esc(l)}</p></li>`).join('')}</ul>`;
}
const quieta = () => `<style>${CSS}</style>${llana()}`;
function prepara() {
  const reducido = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, prueba = document.createElement('canvas');
  if (reducido || !prueba.getContext || !prueba.getContext('2d')) { api.viva = false; seccion.classList.remove('al-anima'); seccion.classList.add('al', 'al-quieta'); seccion.innerHTML = quieta(); return Promise.resolve(api); }
  api.viva = true; seccion.classList.remove('al-quieta'); seccion.classList.add('al', 'al-anima');
  seccion.innerHTML = `<style>${CSS}</style><div class="al-fija"><div class="al-lamp" aria-hidden="true"></div><canvas aria-hidden="true"></canvas>${ARCHIVOS.map((a, i) => img(i)).join('')}</div><div class="al-papel">${llana()}</div>`;
  fija = seccion.querySelector('.al-fija'); lienzo = seccion.querySelector('canvas'); lamp = seccion.querySelector('.al-lamp'); imgs = [...fija.querySelectorAll('.al-icono')]; ctx = lienzo.getContext('2d');
  FUENTE = getComputedStyle(seccion).fontFamily; mide();
  return (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => { mide(); return api; });
}
const ancho = (t, peso = 600, tam = 100) => { ctx.font = `${peso} ${tam}px ${FUENTE}`; if ('letterSpacing' in ctx) ctx.letterSpacing = (-.025 * tam).toFixed(2) + 'px'; return ctx.measureText(t).width / tam; };
function parte(s, tam, max, peso = 600) {
  const out = [[]]; let x = 0, c = 0, blanco = false; const esp = (ancho('a a', peso, tam) - ancho('aa', peso, tam)) * tam;
  s.split(/(\*)/).forEach(tr => { if (tr === '*') { blanco = !blanco; if (blanco) c++; return; } tr.split(' ').forEach(p => { if (!p) return; const w = ancho(p, peso, tam) * tam;
    if (x + w > max && out[out.length - 1].length) { out.push([]); x = 0; } out[out.length - 1].push({ p, x, w, c: blanco ? c : 0 }); x += w + esp; }); });
  return out;
}
function pareja(s, tam, max, peso = 600) {
  let R = parte(s, tam, max, peso); if (R.length < 2) return R; let lo = max / R.length, hi = max;
  for (let i = 0; i < 9; i++) { const md = (lo + hi) / 2, Q = parte(s, tam, md, peso); if (Q.length > R.length) lo = md; else { hi = md; R = Q; } } return R;
}
function porApp(s, tam, max) {
  const P = [...s.matchAll(/([^*]*)\*([^*]+)\*/g)], fin = s.slice(s.lastIndexOf('*') + 1).trim(), entra = P[0][1], apps = P.map((m, i) => ((i ? m[1].trim() + ' ' : '') + m[2] + (i === P.length - 1 ? fin : '')).trim());
  const R = parte(entra.trim(), tam, max); apps.forEach((a, i) => parte(a, tam, max).forEach(l => R.push(l.map(w => ({ ...w, c: i + 1 }))))); return R;
}
function mide(origenes) {
  if (!api.viva) return; if (origenes) origen = origenes; W = fija.clientWidth; H = fija.clientHeight; if (!W || !H) return;
  const ancha = W >= 900 && W / H > 1.15, pad = Math.max(22, Math.min(W * .066, 96));
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const fMax = W - 2 * pad, fT0 = ancha ? Math.max(22, Math.min(W * .0195, 30)) : 20; let fTam = fT0;
  for (let i = 0; i < 6; i++) { const an = Math.max(...porApp(TEXTOS.frase, fTam, 1e5).map(l => l[l.length - 1].x + l[l.length - 1].w)); if (an <= fMax || fTam <= 15.5) break; fTam = Math.max(15.5, fTam * fMax / (an + 1)); }
  const frase = porApp(TEXTOS.frase, fTam, fMax);
  const fAlto = frase.length * fTam * 1.2, arriba = (ancha ? Math.max(36, H * .06) : 20), pTam = Math.max(16, fTam * .8), pie = [TEXTOS.finanzas.que, null, TEXTOS.codigo.que].map(s => s ? pareja(s, pTam, W - 2 * pad) : []), nP = Math.max(...pie.map(l => l.length));
  const techo = arriba + fAlto + fTam * 1.1 + pTam * (1.2 * nP - .45) + (ancha ? H * .04 : 18);
  const ds = ancha ? Math.max(40, Math.min(H * .055, 52)) : 34, piso = H - ds * 1.7, z = { cx: W / 2, cy: techo + (piso - techo) * .5, w: W - 2 * pad, h: (piso - techo) * .94 };
  const dock = [-1, 0, 1].map(i => [W / 2 + i * ds * 1.75, H - ds * .95]), Sf = ancha ? Math.min(W * .11, H * .2, 160) : Math.min(W * .22, 96), fila = [-1, 0, 1].map(i => [W / 2 + i * Sf * 1.5, H * .5]);
  const alta = W < H, des = (origen || [-1, 0, 1].map(i => alta ? { x: W / 2, y: H * (2 / 3 + i * .155), r: W * .137 } : { x: W * (2 / 3 + i * .16), y: H / 2, r: Math.min(W, 1.6 * H) * .072 })).map(l => Array.isArray(l) ? [l[0], l[1], Math.min(W, 1.6 * H) * .072] : [l.x, l.y, l.r]);
  imgs.forEach((im, i) => { im.style.width = im.style.height = Sf.toFixed(1) + 'px'; im.style.transform = `translate(${(fila[i][0] - Sf / 2).toFixed(1)}px,${(fila[i][1] - Sf / 2).toFixed(1)}px)`; });
  const fz = TEXTOS.finanzas, F = {};
  if (ancha) { F.rw = Math.min(z.w * .36, 480); F.rh = Math.min(z.h * .92, F.rw * 1.3); F.rx = -z.w * .24 - F.rw / 2; F.ry = -F.rh / 2; F.kw = Math.min(z.w * .42, 560); F.kh = F.kw * .6; F.kx = z.w * .2 - F.kw / 2; F.ky = -F.kh / 2; }
  else { F.rw = z.w * .9; F.rh = z.h * .44; F.rx = -F.rw / 2; F.ry = -z.h / 2; F.kw = z.w; F.kh = Math.min(F.kw * .6, z.h * .48); F.kx = -F.kw / 2; F.ky = z.h / 2 - F.kh; }
  F.sal = F.rw * .05; F.fila = (F.rh - F.sal * 2 - F.rw / 14 - 3 * F.sal * .6) / 4; F.borde = F.kh * .13; F.tGr = Math.min(F.kh * .34, (F.kw - F.kh * .13 * 3.8) / ancho(MONTO, 700, 60)); F.bT = Math.max(17, F.kh * .075); F.bT *= Math.min(1, (F.kw - 2 * F.borde) / (fz.opcion.reduce((a, op) => a + ancho(op, 600, F.bT) * F.bT + F.bT * 2.53, 0) + F.bT * .6 * (fz.opcion.length - 1))); F.bh = F.bT * 2.3;
  F.tSi = Math.max(16, Math.min(F.kh * .12, (F.kw - 2 * F.borde) / (ancho(SIGUE.join(' '), 600, 30) + .3)));
  F.rT = Math.max(11, Math.min(F.fila * .34, (F.rw - 2 * F.sal - F.fila * 1.3) / (ancho(fz.resultado, 600, 22) + ancho(MONTO, 700, 22) + 1.5)));
  const y = TEXTOS.agentes, cols = ancha ? 5 : 3, nA = 14, fw = Math.min(z.w / cols * .8, 190), fh = fw * .3, px0 = z.w / cols, py0 = Math.min(z.h / Math.ceil(nA / cols) * .82, fh * 2.6);
  const seg = y.resumen.split(/(?<=,) /), sEm = seg.map(s => ancho(s, 600, ancha ? 54 : 30)), ins = .92, hue = .3, sep = .42;
  const tot = sEm.reduce((a, b) => a + b, 0) + seg.length * (ins + hue) + (seg.length - 1) * sep, sTam = Math.min(ancha ? 58 : 40, z.w / tot);
  const unaLinea = sTam >= (ancha ? 30 : 22), rTam = unaLinea ? sTam : Math.min(34, z.w / Math.max(...sEm.map(e => e + ins + hue)));
  const cw = Math.min(z.w, ancha ? 940 : 520), qTam = ancha ? Math.max(26, Math.min(cw / 21, 46)) : 22, bordeC = qTam * .9;
  const k = y.pregunta.indexOf(':'), quien = k < 0 ? '' : y.pregunta.slice(0, k).trim(), qué = (k < 0 ? y.pregunta : y.pregunta.slice(k + 1)).replace(/\*/g, '').trim();
  const qL = pareja(qué, qTam, cw - 2 * bordeC), bTam = Math.max(18, qTam * .72), bh = bTam * 2.3, chAlto = bordeC * 1.1 + qTam * 1.3 + qL.length * qTam * 1.16 + bordeC * .7 + bh + bordeC;
  const A = { cols, nA, fw, fh, px0, py0, seg, sEm, ins, hue, sep, rTam, unaLinea, cw, qTam, bordeC, quien, qL, bTam, bh, chAlto, rsTam: Math.max(17, qTam * .62), rsL: pareja(y.resultado, Math.max(17, qTam * .62), cw - Math.max(17, qTam * .62) * 2.2) };
  { const eS = unaLinea ? .62 : .7, rA = (unaLinea ? 1 : 1 + 1.25 * (seg.length - 1)) * rTam * eS, rsA = A.rsTam * (1.2 * A.rsL.length + 1.3), aire = Math.max(30, rTam * eS * 1.15) + cw * .012, alto = rA + aire + chAlto + rsA, eQ = Math.min(1, z.h * 1.03 / alto), y0 = -alto * eQ / 2;
    Object.assign(A, { eS, eQ, aire, yRes: y0 + rA * eQ / 2, yCh: y0 + (rA + aire + chAlto / 2) * eQ }); }
  const c = TEXTOS.codigo, w0 = Math.min(z.w * (ancha ? .3 : .62), z.h * .52, 380), h0 = w0 * 1.16, Wm = Math.min(z.w, ancha ? 880 : 560);
  const pMin = ancha ? 18 : 14; let px = Math.max(pMin, Math.min(Wm / 31, 28)); const chF = Math.min(z.w / 3.3, 220) * .3, hLs = t => c.hallazgo.map(s => pareja(s, t, Wm - t * (ancha ? 5.6 : 7.2))), nR = Math.max(...hLs(px).map(l => l.length));
  const paso = Math.min(px * (1.16 * nR + 1.3), (z.h - chF * 1.7 - px * 1.6) / 8), Hm = 8 * paso; px = Math.max(pMin, Math.min(px, paso / (1.16 * nR + (ancha ? .5 : .95)))); const hL = hLs(px);
  const P = { w0, h0, Wm, Hm, px, hL, paso, cw: Math.min(z.w / 3.3, 220) };
  G = { ancha, pad, z, frase, fTam, fAlto, arriba, pTam, pie, A, P, F, ds, dock, des, fila, Sf,
    eje: [[z.cx + F.rx + F.rw / 2, z.cy + F.ry + F.rh / 2, ds * .44 / F.rw], [z.cx, z.cy, ds / (z.h * .9)], [z.cx, z.cy, 1]] };
  dpr = Math.min(window.devicePixelRatio || 1, ancha ? 1.5 : 2, Math.sqrt(2.5e6 / (W * H)));
  const a = Math.round(W * dpr), b = Math.round(H * dpr); if (lienzo.width !== a || lienzo.height !== b) { lienzo.width = a; lienzo.height = b; }
}
function bez(out, a, b, c, d, n, sinPrimero) { for (let i = sinPrimero ? 1 : 0; i <= n; i++) { const t = i / n, u = 1 - t; out.push([u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0], u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1]]); } return out; }
const mk = (x, y, s, yaw, pit, rol, ox = 0, oy = 0, os = 1) => ({ x, y, s, cy: Math.cos(yaw), sy: Math.sin(yaw), cp: Math.cos(pit), sp: Math.sin(pit), cr: Math.cos(rol), sr: Math.sin(rol), ox, oy, os });
function pr(L, u, v, w = 0) {
  u = (L.ox + u * L.os) * L.s; v = (L.oy + v * L.os) * L.s; w *= L.s;
  const x1 = u * L.cr - v * L.sr, y1 = u * L.sr + v * L.cr, x2 = x1 * L.cy + w * L.sy, z2 = -x1 * L.sy + w * L.cy, y3 = y1 * L.cp + z2 * L.sp, z3 = -y1 * L.sp + z2 * L.cp, k = FOCO / (FOCO + z3);
  const X = L.x + x2 * k, Y = L.y + y3 * k; return L.fijo ? [X, Y] : [CAM.ox + (X - CAM.cx) * CAM.k, CAM.oy + (Y - CAM.cy) * CAM.k];
}
function rrect(L, x, y, a, b, r, w = 0) {
  r = Math.max(0, Math.min(r, a / 2, b / 2)); ctx.beginPath();
  const K = [[x + a - r, y + r, -1], [x + a - r, y + b - r, 0], [x + r, y + b - r, 1], [x + r, y + r, 2]];
  const N = r > 24 ? 14 : 4; for (let c = 0; c < 4; c++) for (let j = 0; j <= N; j++) { const an = (K[c][2] + j / N) * Math.PI / 2, p = pr(L, K[c][0] + r * Math.cos(an), K[c][1] + r * Math.sin(an), w); c || j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }
  ctx.closePath();
}
const raya = (o, an = 1.4, col = LILA) => { ctx.strokeStyle = `rgba(${col},${o})`; ctx.lineWidth = an; ctx.stroke(); };
const llena = (o, col = CLARO) => { ctx.fillStyle = `rgba(${col},${o})`; ctx.fill(); };
function parcial(P, a, b) {
  let T = 0; const Ls = [0]; for (let i = 1; i < P.length; i++) Ls.push(T += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const A = a * T, B = b * T; let punta = null, ini = false; ctx.beginPath(); if (B <= A) return null;
  for (let i = 1; i < P.length; i++) {
    if (Ls[i] < A || Ls[i - 1] > B) continue; const d = Ls[i] - Ls[i - 1] || 1, k0 = (Math.max(A, Ls[i - 1]) - Ls[i - 1]) / d, k1 = (Math.min(B, Ls[i]) - Ls[i - 1]) / d;
    if (!ini) { ctx.moveTo(mix(P[i - 1][0], P[i][0], k0), mix(P[i - 1][1], P[i][1], k0)); ini = true; }
    punta = [mix(P[i - 1][0], P[i][0], k1), mix(P[i - 1][1], P[i][1], k1)]; ctx.lineTo(punta[0], punta[1]);
  }
  return punta;
}
const luzLinea = (o, an = 2.2) => { ctx.lineCap = ctx.lineJoin = 'round'; raya(.26 * o, an * 4.2, ANCHA); raya(o, an, CLARO); };
function punto(x, y, r, o) {
  if (o <= 0) return; const g = ctx.createRadialGradient(x, y, 0, x, y, r * 6); g.addColorStop(0, `rgba(170,160,255,${.5 * o})`); g.addColorStop(1, 'rgba(170,160,255,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 6, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); llena(o);
}
function aguarda(x, y, r, o, onda, quieto = 1) {
  if (o <= 0) return; const g = ctx.createRadialGradient(x, y, 0, x, y, r * 5); g.addColorStop(0, `rgba(${AMBAR},${.4 * o})`); g.addColorStop(1, `rgba(${AMBAR},0)`);
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 5, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); llena(o, AMBAR);
  if (!quieto) return; const k = onda % 1; ctx.beginPath(); ctx.arc(x, y, r * (1.3 + 1.9 * k), 0, 7); raya(o * (1 - k) * .85, 1.6, AMBAR);
}
function vidrio(L, x, y, w, h, r, T, luz = 0) {
  caja('vid', L, x, y, w, h);
  rrect(L, x, y, w, h, r, T); ctx.fillStyle = 'rgba(34,32,66,.96)'; ctx.fill(); raya(.42);
  if (luz > 0) [[22, .035], [13, .06], [6, .1]].forEach(([an, o]) => { rrect(L, x, y, w, h, r); raya(o * luz, an, '200,196,255'); });
  rrect(L, x, y, w, h, r); ctx.fillStyle = VID; ctx.fill();
  const p = pr(L, x, y), q = pr(L, x + Math.min(w, h * 2.2) * .6, y + h * .9), g = ctx.createLinearGradient(p[0], p[1], q[0], q[1]);
  g.addColorStop(0, 'rgba(160,160,255,.24)'); g.addColorStop(.42, 'rgba(160,160,255,.05)'); g.addColorStop(.43, 'rgba(160,160,255,.1)'); g.addColorStop(.62, 'rgba(160,160,255,.02)'); g.addColorStop(1, 'rgba(160,160,255,0)');
  ctx.fillStyle = g; ctx.fill();
  raya(1, mix(1.4, 1.8, luz), luz > 0 ? `${Math.round(mix(214, 255, luz))},${Math.round(mix(208, 255, luz))},255` : LILA);
}
const aro = (L, x, y, r, k, o = 1) => { rrect(L, x - r, y - r, 2 * r, 2 * r, r); if (k > 0) { rrect(L, x - r - 4, y - r - 4, 2 * r + 8, 2 * r + 8, r + 4); llena(.35 * k * o, ANCHA); rrect(L, x - r, y - r, 2 * r, 2 * r, r); llena(k * o, '255,255,255'); } if (k < 1) raya(.6 * o * (1 - k), 1.5); };
const DEST = [[0, 250, 247, 255, 1], [.03, 250, 247, 255, 1], [.052, 200, 186, 255, .82], [.1, 200, 186, 255, .545], [.2, 200, 186, 255, .33], [.35, 200, 186, 255, .195], [.5, 200, 186, 255, .109], [.7, 200, 186, 255, .035], [.85, 200, 186, 255, .008], [1, 200, 186, 255, 0]];
function destello(x, y, r, o) {
  if (o <= 0 || r <= 0) return; const g = ctx.createRadialGradient(x, y, 0, x, y, r); DEST.forEach(([d, R, V2, B, a]) => g.addColorStop(d, `rgba(${R},${V2},${B},${a * o})`));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
}
const PLANO = mk(0, 0, 1, 0, 0, 0); PLANO.fijo = true;
function escribe(L, s, x, y, tam, col, o = 1, al = 'left', peso = 600, signo = false) {
  if (o <= 0) return 0;
  ctx.font = `${peso} ${tam}px ${FUENTE}`; if ('letterSpacing' in ctx) ctx.letterSpacing = (-.025 * tam).toFixed(2) + 'px'; const w = ctx.measureText(s).width;
  if (CAJAS) caja('txt', L, al === 'center' ? x - w / 2 : al === 'right' ? x - w : x, y - tam * .5, w, tam, s, o);
  if (TAPA && !signo) { const x0 = al === 'center' ? x - w / 2 : al === 'right' ? x - w : x; rrect(L, x0, y - tam * .3, w, tam * .6, tam * .14); llena(o * .42, col); return w; }
  const p0 = pr(L, x, y), p1 = pr(L, x + 1, y), p2 = pr(L, x, y + 1);
  ctx.setTransform(dpr * (p1[0] - p0[0]), dpr * (p1[1] - p0[1]), dpr * (p2[0] - p0[0]), dpr * (p2[1] - p0[1]), dpr * p0[0], dpr * p0[1]);
  ctx.textAlign = al; ctx.textBaseline = 'middle'; ctx.fillStyle = `rgba(${col},${o})`; ctx.fillText(s, 0, tam * .04);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0); return w;
}
const renglones = (L, R, x, y, tam, col, o, alto = 1.16) => R.forEach((lin, j) => lin.forEach(w => escribe(L, w.p, x + w.x, y + j * tam * alto, tam, typeof col === 'function' ? col(w) : col, o)));
function insignia(L, x, y, r, tipo, o = 1, g = 0) {
  if (o <= 0) return; const a = ctx.globalAlpha; ctx.globalAlpha = a * o;
  if (tipo === 'corre') {
    rrect(L, x - r, y - r, 2 * r, 2 * r, r); raya(.22, r * .26);
    ctx.beginPath(); for (let i = 0; i <= 12; i++) { const an = g + i / 12 * 3.6, p = pr(L, x + Math.cos(an) * r, y + Math.sin(an) * r); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } raya(1, r * .26, PREG);
  } else {
    const col = tipo === 'ok' ? VERDE : tipo === 'falla' ? ROJO : PREG; rrect(L, x - r, y - r, 2 * r, 2 * r, r); llena(1, col);
    if (tipo === 'ok') { ctx.beginPath(); [[-.42, .02], [-.12, .32], [.44, -.3]].forEach((q, i) => { const p = pr(L, x + q[0] * r, y + q[1] * r); i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); raya(1, r * .26, TINTA); }
    else escribe(L, tipo === 'falla' ? '!' : '?', x, y, r * 1.45, TINTA, 1, 'center', 800, true);
  }
  ctx.globalAlpha = a;
}
function hoja(L, x, y, w, h, r, col, o = 1, fondo = .34) {
  rrect(L, x, y, w, h, r); ctx.fillStyle = `rgba(26,23,48,${fondo * o})`; ctx.fill();
  const p = pr(L, x, y), q = pr(L, x + w * .7, y + h * .8), g = ctx.createLinearGradient(p[0], p[1], q[0], q[1]);
  g.addColorStop(0, `rgba(170,165,255,${.2 * o})`); g.addColorStop(.42, `rgba(170,165,255,${.04 * o})`); g.addColorStop(.43, `rgba(170,165,255,${.09 * o})`); g.addColorStop(1, 'rgba(170,165,255,0)');
  ctx.fillStyle = g; ctx.fill(); raya(.85 * o, 1.4, col);
}
const APAGADO = [112, 112, 126];
function frase(t, o = 1) {
  const { frase: F, fTam, pad, arriba } = G, todas = sm(.972, .992, t), col = [0, 1, 2, 3].map(c => { const k = !c ? 0 : Math.max(todas, sm(V[c - 1][0] - .004, V[c - 1][0] + .016, t) * (1 - sm(V[c - 1][1] - .004, V[c - 1][1] + .016, t))); return APAGADO.map(a => Math.round(mix(a, 255, k))).join(','); });
  renglones(PLANO, F, pad, arriba + fTam * .6, fTam, w => col[w.c], o, 1.2);
}
const hora = n => { const h = (23 + n * 8) % 24, m = n >= 1 ? 0 : Math.floor((h % 1) * 6) * 10; return String(Math.floor(h)).padStart(2, '0') + ':' + String(m).padStart(2, '0'); };
function agentes(u, z) {
  const { ancha } = G, { cols, nA, fw, fh, px0, py0, seg, sEm, ins, hue, sep, rTam, unaLinea, cw, qTam, bordeC, quien, qL, bTam, bh, chAlto, rsTam, rsL, eS: eR, eQ, yRes, yCh } = G.A, y = TEXTOS.agentes;
  const n = sm(.03, .4, u), alba = sm(.28, .5, u), k = sm(.44, .56, u), dice = sm(.52, .6, u), q = sm(.66, .76, u), resp = sm(.84, .88, u), anda = sm(.88, .96, u);
  const L = mk(z.cx, z.cy, 1, ancha ? -.1 : -.05, .02, 0), ESPERA = ancha ? 6 : 4, FALLA = ancha ? 9 : 7, filas = Math.ceil(nA / cols);
  if (alba > 0) { const g = ctx.createRadialGradient(W / 2, H * 1.12, 0, W / 2, H * 1.12, H * .95); g.addColorStop(0, `rgba(190,160,255,${.2 * alba * (1 - .45 * q)})`); g.addColorStop(.5, `rgba(150,130,250,${.06 * alba * (1 - .45 * q)})`); g.addColorStop(1, 'rgba(150,130,250,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
  escribe(PLANO, hora(n), W - G.pad, G.ancha ? G.arriba + G.fTam * .6 : G.arriba + G.fAlto + G.fTam * .75, G.fTam * (G.ancha ? 1.15 : 1), alba > .5 ? PREG : GRIS, (1 - k) * sm(0, .05, u), 'right', 600);
  const r = rTam * ins / 2, qs = sm(0, .6, q), yS = mix(-z.h * .04, yRes, qs), eS = mix(1, eR * eQ, qs), sitio = []; let xs = 0;
  const totW = unaLinea ? (sEm.reduce((a, b) => a + b, 0) + seg.length * (ins + hue) + (seg.length - 1) * sep) * rTam : 0;
  seg.forEach((s, i) => { const w = (sEm[i] + ins + hue) * rTam, x = unaLinea ? -totW / 2 + xs : -Math.max(...sEm) * rTam / 2 - (ins + hue) * rTam / 2, yy = unaLinea ? 0 : (i - 1) * rTam * 1.25; sitio.push([x, yy, w]); xs += w + sep * rTam; });
  const Ls = mk(z.cx, z.cy + yS, eS, ancha ? -.1 : -.05, .02, 0), TIPOS = ['ok', 'falla', 'espera'];
  let amb = null;
  for (let i = 0; i < nA; i++) {
    const c = i % cols, f = Math.floor(i / cols), enFila = f === filas - 1 ? nA - f * cols : cols, tipo = i === ESPERA ? 2 : i === FALLA ? 1 : 0;
    const X = (c - (enFila - 1) / 2) * px0 + ((i * 13) % 14 - 7) * fw / 60, Y = (f - (filas - 1) / 2) * py0 + ((i * 11) % 14 - 7) * fh / 22 + z.h * .03;
    const fin = lim(n * (1.5 + (i % 4) * .2) - .2) >= 1, d = pr(Ls, sitio[tipo][0] + r, sitio[tipo][1]), o0 = pr(L, X - fw / 2 + fh / 2, Y), ki = sm(i * .012, .7 + i * .012, k);
    const bx = mix(o0[0], d[0], ki), by = mix(o0[1], d[1], ki) - Math.sin(ki * Math.PI) * fh * .6;
    alfa((1 - sm(0, .6, k)) * sm(i * .004, .05 + i * .004, u));
    if (ctx.globalAlpha > 0) {
      vidrio(L, X - fw / 2, Y - fh / 2, fw, fh, fh / 2, fh * .16, fin && tipo === 2 ? .5 : 0);
      rrect(L, X - fw / 2 + fh * 1.02, Y - fh * .07, fw * (.34 + ((i * 7) % 5) * .05), fh * .14, fh * .07); llena(fin ? .5 : .28, fin ? CLARO : GRIS);
      if (!fin) { const v = (u * (9 + i % 3 * 3) + i * .37) % 1; rrect(L, X - fw / 2 + fh * 1.02 + v * fw * .46, Y - fh * .07, fw * .1, fh * .14, fh * .07); llena(.95 * Math.sin(v * Math.PI), '255,255,255'); }
    }
    alfa(1);
    const rr = mix(fh * .3, r * eS, ki);
    if (k < 1 || true) insignia(PLANO, bx, by, rr * CAM.k, fin ? TIPOS[tipo] : 'corre', sm(i * .004, .05 + i * .004, u) * (ki >= 1 && dice >= 1 ? 0 : 1), u * 40 + i);
    if (tipo === 2 && fin) amb = unaLinea ? [bx + rr * 1.02, by - rr * 1.3, rr] : [bx + rr * 1.25, by - rr * .95, rr];
  }
  if (dice > 0) seg.forEach((s, i) => { const [x, yy] = sitio[i], o = dice * (i < 2 ? mix(1, .5, q) : 1);
    insignia(Ls, x + r, yy, r, TIPOS[i], o); escribe(Ls, s, x + (ins + hue) * rTam, yy, rTam, '255,255,255', o); });
  let luz = pr(L, 0, z.h * .1);
  if (q > 0) {
    const Lc = mk(z.cx, z.cy + yCh, mix(.8, 1, q) * eQ, ancha ? -.1 : -.05, .02, 0), x0 = -cw / 2, y0 = -chAlto / 2;
    alfa(sm(.45, 1, q)); vidrio(Lc, x0, y0, cw, chAlto, qTam * .8, cw * .02, .55);
    let yy = y0 + bordeC * 1.1 + qTam * .5; insignia(Lc, x0 + bordeC + qTam * .5, yy, qTam * .5, resp > .5 ? 'corre' : 'espera', 1, u * 40);
    escribe(Lc, quien, x0 + bordeC + qTam * 1.35, yy, qTam * .68, GRIS, 1);
    yy += qTam * 1.3; renglones(Lc, qL, x0 + bordeC, yy, qTam, '255,255,255', 1); yy += (qL.length - 1) * qTam * 1.16 + qTam * .58 + bordeC * .7;
    let bx = x0 + bordeC; y.opcion.forEach((op, i) => { const bw = ancho(op, 600, bTam) * bTam + bh * 1.1, si = i === 0 ? resp : 0;
      rrect(Lc, bx, yy, bw, bh, bh / 2); ctx.fillStyle = `rgba(${Math.round(mix(22, 240, si))},${Math.round(mix(20, 236, si))},${Math.round(mix(40, 255, si))},${mix(.9, 1, si)})`; ctx.fill(); raya(mix(.5, 1, si) * (i ? mix(1, .45, resp) : 1), 1.4, si > .5 ? '255,255,255' : LILA);
      escribe(Lc, op, bx + bw / 2, yy + bh / 2, bTam, si > .5 ? TINTA : '255,255,255', i ? mix(1, .4, resp) : 1, 'center'); bx += bw + bTam * .6; });
    alfa(1);
    if (anda > 0) { const yr = y0 + chAlto + rsTam * 1.9, R = rsL;
      insignia(Lc, x0 + rsTam * .7, yr, rsTam * .52, 'corre', anda, u * 40); renglones(Lc, R, x0 + rsTam * 1.9, yr, rsTam, CLARO, anda, 1.2); }
    const e = pr(Lc, cw / 2 - bordeC * .9, y0 + bordeC * .9); if (amb) amb = [mix(amb[0], e[0], q), mix(amb[1], e[1], q), mix(amb[2], qTam * .55, q)];
    luz = pr(Lc, 0, 0);
  }
  if (amb) ambar(amb, mix(Math.max(3.5, amb[2] * .34), Math.max(6.5, amb[2] * .46), q) / CAM.k, sm(.86, .96, u), u, 1, 1, bordeC * .9 + 14);
  return [mix(W / 2, luz[0], sm(.4, .7, u)), mix(H * .7, luz[1], sm(.4, .7, u))];
}
const RENGLON = [.62, .78, .5, .7, .4, .84, .5], NL = 8, MARCAS = [[1, 3], [1], [3, 5]], LINEA = [1, 3, 5], SOLA = 5;
function codigo(u, z) {
  const { ancha } = G, { w0, h0, Wm, Hm, px, hL, paso, cw } = G.P, c = TEXTOS.codigo;
  const ent = sm(.02, .14, u), abre = sm(.16, .26, u) * (1 - sm(.44, .56, u)), pila = sm(.44, .56, u), une = sm(.56, .66, u), sola = sm(.64, .72, u);
  const e1 = sm(.76, .79, u), e2 = sm(.82, .85, u), vuelve = sm(.855, .925, u), ico = sm(.93, .968, u), baja = sm(.972, 1, u), yaw = (ancha ? -.14 : -.07) * (1 - une);
  const ch = cw * .3, yF = -z.h / 2 + ch * .7, hueco = cw * .12, nF = c.iniciales.length, x0F = -(nF * cw + (nF - 1) * hueco) / 2, LF = mk(z.cx, z.cy, 1, 0, 0, 0), fuera = 1 - sm(0, .5, ico);
  const ficha = (L, x, y, w, h, ini, o, vivo, notas = 0) => { if (o <= 0) return; alfa(o); vidrio(L, x, y, w, h, h * .3, h * .1, vivo);
    rrect(L, x + h * .18, y + h * .18, h * .64, h * .64, h * .32); llena(.16, PREG); raya(.5, 1.2, PREG); escribe(L, ini, x + h * .5, y + h * .5, h * .27, CLARO, 1, 'center', 700);
    rrect(L, x + h * 1.02, y + h * .3, w * .4, h * .13, h * .06); llena(.5, CLARO); rrect(L, x + h * 1.02, y + h * .58, w * .2, h * .11, h * .05); llena(.6, VERDE); rrect(L, x + h * 1.02 + w * .23, y + h * .58, w * .1, h * .11, h * .05); llena(.6, ROJO);
    for (let i = 0; i < 2; i++) if (notas > i * .5) { const p = pr(L, x + w - h * (.42 + i * .36), y + h * .5); ctx.beginPath(); ctx.arc(p[0], p[1], h * .11, 0, 7); llena(sm(i * .5, i * .5 + .5, notas), '255,255,255'); }
    alfa(1); };
  for (let i = 1; i < nF; i++) ficha(LF, x0F + i * (cw + hueco), yF - ch / 2, cw, ch, c.iniciales[i], sm(0, .05, u) * mix(1, .5, ent) * fuera, 0);
  if (ent < 1) ficha(LF, x0F, yF - ch / 2, cw, ch, c.iniciales[0], sm(0, .05, u) * (1 - sm(.3, .9, ent)), ent);
  else { if (vuelve < 1) { alfa(1 - vuelve); rrect(LF, x0F, yF - ch / 2, cw, ch, ch * .3); ctx.setLineDash([5, 7]); raya(.28, 1.2); ctx.setLineDash([]); alfa(1); }
    ficha(LF, x0F, yF - ch / 2, cw, ch, c.iniciales[0], vuelve * fuera, vuelve, sm(.5, 1, vuelve) * 1.01); }
  const w = mix(w0, Wm, une), h = mix(h0, Hm, une), cyH = mix(mix(yF, z.h * .13, ent), -z.h / 2 + ch * 1.55 + Hm / 2, une), eH = mix(cw / w0, 1, ent) * mix(1, .9, vuelve) * mix(1, Math.min(1, z.w / (w0 * 3.2)), abre);
  const x0 = -w / 2, y0 = -h / 2, yl = j => y0 + (j + 1) * h / NL, m = mix(w0 * .09, px * 1.5, une), radio = mix(w0 * .05, px * .7, une), gr = mix(h0 * .03, px * .3, une);
  const capa = i => mk(z.cx + (i - 1) * w0 * 1.1 * abre * Math.min(1, z.w / (w0 * 3.2)) + i * w0 * .018 * pila * (1 - une), z.cy + cyH + i * w0 * .018 * pila * (1 - une), eH, yaw, .02, 0), L = capa(0);
  const banda = (Lh, j, col, o) => { rrect(Lh, x0 + m * .45, yl(j) - mix(h0 * .036, paso * .44, une), w - m * .9, mix(h0 * .072, paso * .88, une), mix(h0 * .02, px * .34, une)); llena(.2 * o * mix(1, .4, une), col); raya(.7 * o * (1 - une), 1.2, col); };
  let amb = null; const cont = (1 - sm(0, .35, ico)) * sm(.2, .8, ent);
  if (cont > 0) for (let i = 2; i >= 0; i--) {
    if (i && abre <= 0 && pila <= 0) continue; const Li = capa(i), ve = sm(.3 + i * .04, .37 + i * .04, u);
    alfa(cont); vidrio(Li, x0, y0, w, h, radio, w0 * .03); if (abre > 0 || i) { rrect(Li, x0, y0, w, h, radio); raya(sm(.16, .24, u) * (1 - une), 1.6, MODELO[i]); }
    RENGLON.forEach((k, j) => { const esM = LINEA.includes(j), o = esM ? 1 - une : j === SOLA + 1 ? 1 - sola : mix(.55, .22, une);
      if (o > 0) { rrect(Li, x0 + m * (1 + (j % 3 === 1 ? .7 : 0) + 1.2 * une), yl(j) - h * .013, (w - 2.6 * m) * k, h * .026, h * .013); llena(.5 * o, GRIS); } });
    alfa(cont * ve * (1 - pila));
    if (ctx.globalAlpha > 0) MARCAS[i].forEach(j => { banda(Li, j, MODELO[i], 1); const p = pr(Li, x0 + w - m * .9, yl(j)); if (j !== SOLA) { ctx.beginPath(); ctx.arc(p[0], p[1], gr * eH, 0, 7); llena(1, MODELO[i]); } });
    if (ve > 0 && MARCAS[i].includes(SOLA) && pila < 1) amb = pr(Li, x0 + w - m * .9, yl(SOLA));
    alfa(1);
  }
  if (pila > 0 && cont > 0) { alfa(cont * pila); const n = {};
    MARCAS.forEach((ms, i) => ms.forEach(j => { n[j] = (n[j] || 0) + 1; banda(L, j, MODELO[i], 1); const p = pr(L, x0 + w - m * .9 - (n[j] - 1) * gr * 2.7, yl(j)); if (j === SOLA) amb = [mix(amb ? amb[0] : p[0], p[0], pila), mix(amb ? amb[1] : p[1], p[1], pila)]; else { ctx.beginPath(); ctx.arc(p[0], p[1], gr * eH, 0, 7); llena(1, MODELO[i]); } }));
    alfa(1); }
  const aros = LINEA.map(j => [x0 + m * 1.25, yl(j)]);
  if (une > 0 && cont > 0) { alfa(cont); LINEA.forEach((j, r) => { const si = r !== 1, el = r === 0 ? e1 : r === 2 ? e2 : 0, yy = yl(j), o = sm(.55, 1, une) * (si ? 1 : mix(1, .45, e2));
    if (el > 0) { rrect(L, x0 + m * .45, yy - paso * .44, w - m * .9, paso * .88, px * .34); raya(el, 1.6, '255,255,255'); }
    aro(L, aros[r][0], yy, px * .3, el, o); renglones(L, hL[r], x0 + m * 2.2, yy - (hL[r].length - 1) * px * .58, px, '255,255,255', o); });
    if (sola > 0) escribe(L, c.sola, x0 + m * 2.2, yl(SOLA + 1) - paso * (ancha ? .16 : .02), Math.max(ancha ? 16 : 13, px * .74), PREG, sola); alfa(1); }
  const dest = pr(LF, x0F + cw - ch * .6, yF);
  if (vuelve > 0 && vuelve < 1) [0, 2].forEach((r, i) => { const k = sm(i * .2, .7 + i * .2, vuelve), a = pr(L, aros[r][0], aros[r][1]), x = mix(a[0], dest[0], k), y = mix(a[1], dest[1], k) - Math.sin(k * Math.PI) * ch * .5; if (k > 0 && k < 1) punto(x, y, px * .2, 1); });
  if (vuelve > 0) escribe(LF, c.resultado, ancha ? x0F + cw / 2 : x0F, yF - ch * 1.05, Math.max(17, px * .8), '255,255,255', sm(.6, 1, vuelve) * fuera, ancha ? 'center' : 'left');
  const S0 = Math.min(z.h * .46, z.w * .5, 300), S = mix(S0, G.ds, baja), Lk = mk(mix(z.cx, G.dock[2][0], baja), mix(z.cy + z.h * .06, G.dock[2][1], baja), S / 100, 0, 0, 0);
  if (!amb && pila >= 1) amb = pr(L, x0 + w - m * .9, yl(SOLA));
  const elAmbar = () => { if (!amb) return; const k = sm(.2, .9, vuelve), fin = pr(Lk, 20, -20); let p = [mix(amb[0], dest[0], k), mix(amb[1], dest[1], k) - Math.sin(k * Math.PI) * ch * .5]; p = [mix(p[0], fin[0], ico), mix(p[1], fin[1], ico)];
    aguarda(p[0], p[1], mix(Math.max(5.5, gr * 1.15), S * .095, ico), 1, u * 12, ico <= 0 && vuelve < .2); };
  if (ico <= 0) elAmbar();
  const pv = sm(.7, .75, u) * (1 - sm(.85, .87, u));
  if (pv > 0) { const a = pr(L, aros[0][0] + px * .4, y0 + h - paso * .3), b = pr(L, aros[0][0], aros[0][1]), d = pr(L, aros[2][0], aros[2][1]), k1 = sm(.7, .76, u), k2 = sm(.79, .82, u), x = mix(mix(a[0], b[0], k1), d[0], k2), y = mix(mix(a[1], b[1], k1), d[1], k2), t = ancha ? Math.max(30, px * 1.5) : 25;
    alfa(pv); ctx.beginPath(); [[0, 0], [0, 1], [.27, .76], [.46, 1.2], [.63, 1.12], [.44, .7], [.74, .68]].forEach((q, i) => i ? ctx.lineTo(x + q[0] * t, y + q[1] * t) : ctx.moveTo(x, y)); ctx.closePath(); llena(1, '255,255,255'); raya(1, 1.4, TINTA); if (CAJAS) CAJAS.push({ t: 'pun', a: pv, x0: x, x1: x + t * .74, y0: y, y1: y + t * 1.2 }); alfa(1); }
  if (ico > 0) { const parteK = sm(0, .4, ico), k = sm(.3, 1, ico), F = pr(L, 0, 0), e0 = [x0 * eH, y0 * eH, w * eH, h * eH], gap = e0[3] * .05 * parteK, s = S / 100;
    alfa(sm(.2, .7, ico)); rrect(Lk, -50, -50, 100, 100, 22.5); ctx.fillStyle = '#000'; ctx.fill(); raya(.18, 1); alfa(1);
    [[-25, -25, 28, 12.5], [-25, -6, 50, 12.5], [-25, 13, 50, 12.5]].forEach((b, i) => { const a = pr(Lk, b[0], b[1]), X = mix(F[0] + e0[0], a[0], k), Y = mix(F[1] + e0[1] + i * e0[3] / 3 + gap, a[1], k), ww = mix(e0[2], b[2] * s, k), hh = mix(e0[3] / 3 - 2 * gap, b[3] * s, k), rr = Math.min(mix(radio * eH, 6.25 * s, k), ww / 2, hh / 2);
      alfa(sm(0, .25, ico)); ctx.beginPath(); ctx.roundRect(X, Y, ww, hh, rr); ctx.fillStyle = `rgb(${Math.round(mix(30, 255, k))},${Math.round(mix(28, 255, k))},${Math.round(mix(58, 255, k))})`; ctx.fill(); if (k < 1) raya((1 - k) * .8, 1.4, MODELO[i]); });
    const n = pr(Lk, 20, -20); alfa(sm(.5, .9, ico)); ctx.beginPath(); ctx.arc(n[0], n[1], 14.5 * s, 0, 7); ctx.fillStyle = '#000'; ctx.fill(); alfa(1); elAmbar();
  }
  renglones(PLANO, G.pie[2], G.pad, G.arriba + G.fAlto + G.fTam * 1.1, G.pTam, GRIS, sm(.04, .12, u) * fuera, 1.2);
  return ico > 0 ? pr(Lk, 0, 0) : pr(L, 0, 0);
}
function recibo(L, x, y, w, h, r) {
  const n = 7, d = w / n / 2, P = []; ctx.beginPath();
  for (let j = 0; j <= 6; j++) { const a = Math.PI + j / 6 * Math.PI / 2; P.push([x + r + Math.cos(a) * r, y + r + Math.sin(a) * r]); }
  for (let j = 0; j <= 6; j++) { const a = -Math.PI / 2 + j / 6 * Math.PI / 2; P.push([x + w - r + Math.cos(a) * r, y + r + Math.sin(a) * r]); }
  P.push([x + w, y + h]); for (let j = 1; j < 2 * n; j++) P.push([x + w - j * d, y + h - (j % 2 ? d * .9 : 0)]); P.push([x, y + h]);
  P.forEach((q, j) => { const p = pr(L, q[0], q[1]); j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.closePath();
}
function finanzas(u, z) {
  const { ancha } = G, { rx, ry, rw, rh, fila, sal, kx, ky, kw, kh, tGr, tSi, bT, bh, rT, borde } = G.F, f = TEXTOS.finanzas, L = mk(z.cx, z.cy, 1, ancha ? -.1 : -.04, .02, 0);
  const llega = sm(.36, .44, u), marca = sm(.58, .66, u), guarda = sm(.7, .82, u), visto = sm(.82, .86, u);
  recibo(L, rx, ry, rw, rh, rw * .05); ctx.fillStyle = VID; ctx.fill();
  { const p = pr(L, rx, ry), q = pr(L, rx + rw * .7, ry + rh * .6), g = ctx.createLinearGradient(p[0], p[1], q[0], q[1]); g.addColorStop(0, 'rgba(160,160,255,.22)'); g.addColorStop(.42, 'rgba(160,160,255,.04)'); g.addColorStop(.43, 'rgba(160,160,255,.09)'); g.addColorStop(1, 'rgba(160,160,255,0)'); ctx.fillStyle = g; ctx.fill(); raya(1, 1.4); }
  const sitio = i => [rx + sal, ry + sal + i * (fila + sal * .6), rw - 2 * sal, fila];
  const renglon = (x, y, w, h, o, ok, i) => { if (o <= 0) return; alfa(o); rrect(L, x, y, w, h, Math.min(h * .32, 16)); ctx.fillStyle = 'rgba(255,255,255,.045)'; ctx.fill(); raya(.3, 1);
    if (ok > 0) insignia(L, x + h * .5, y + h * .5, h * .26, 'ok', ok); if (ok < 1) { rrect(L, x + h * .24, y + h * .24, h * .52, h * .52, h * .26); raya(.5 * (1 - ok), 1.3); }
    if (i >= 0) { rrect(L, x + h, y + h * .42, w * (.3 + i * .07), h * .16, h * .08); llena(.5, CLARO); rrect(L, x + w - h * .4 - w * (.12 + (i % 2) * .05), y + h * .42, w * (.12 + (i % 2) * .05), h * .16, h * .08); llena(.75, '255,255,255'); } alfa(1); };
  for (let i = 0; i < 3; i++) { const a = .1 + i * .08, k = sm(a, a + .08, u), s = sitio(i);
    renglon(mix(kx + kw * .1, s[0], k), mix(ky + kh * .3, s[1], k), s[2], s[3], sm(a - .01, a + .03, u), sm(a + .075, a + .1, u), i); }
  const s4 = sitio(3), X = mix(kx, s4[0], guarda), Y = mix(ky, s4[1], guarda), Wd = mix(kw, s4[2], guarda), Hd = mix(kh, s4[3], guarda), dentro = 1 - sm(0, .25, guarda);
  if (llega > 0) {
    const Lt = mk(z.cx, z.cy + (1 - llega) * kh * .12, mix(.9, 1, llega), ancha ? -.1 : -.04, .02, 0);
    if (guarda < 1) { alfa(llega * (1 - sm(.6, 1, guarda))); vidrio(Lt, X, Y, Wd, Hd, Math.min(kh * .1, Hd / 2), kw * .03 * (1 - guarda), .45 * (1 - marca)); alfa(1); }
    renglon(X, Y, Wd, Hd, sm(.6, 1, guarda), visto, -1);
    if (dentro > 0) { alfa(llega * dentro); escribe(Lt, MONTO, kx + borde, ky + borde + tGr * .42, tGr, '255,255,255', 1, 'left', 700);
      const ys = ky + borde + tGr * 1.02 + tSi * .6, a = escribe(Lt, SIGUE[0], kx + borde, ys, tSi, '255,255,255'); escribe(Lt, SIGUE[1], kx + borde + a + tSi * .28, ys, tSi, GRIS);
      let bx = kx + borde; const by = ky + kh - borde - bh; f.opcion.forEach((op, i) => { const bw = ancho(op, 600, bT) * bT + bh * 1.1, si = i === 0 ? marca : 0;
        rrect(Lt, bx, by, bw, bh, bh / 2); ctx.fillStyle = `rgba(${Math.round(mix(22, 240, si))},${Math.round(mix(20, 236, si))},${Math.round(mix(40, 255, si))},${mix(.9, 1, si)})`; ctx.fill(); raya(mix(.5, 1, si) * (i ? mix(1, .45, marca) : 1), 1.4, si > .5 ? '255,255,255' : LILA);
        escribe(Lt, op, bx + bw / 2, by + bh / 2, bT, si > .5 ? TINTA : '255,255,255', i ? mix(1, .4, marca) : 1, 'center'); bx += bw + bT * .6; }); alfa(1); }
    const dice = sm(.6, 1, guarda); if (dice > 0) { alfa(dice); escribe(L, f.resultado, s4[0] + s4[3], s4[1] + s4[3] / 2, rT, '255,255,255'); escribe(L, MONTO, s4[0] + s4[2] - s4[3] * .4, s4[1] + s4[3] / 2, rT, '255,255,255', 1, 'right', 700); alfa(1); }
    const A = pr(Lt, kx + kw - borde * .9, ky + borde * .9), B = pr(Lt, kx + borde + bh * .1, ky + kh - borde - bh), C = pr(L, s4[0] + s4[2] - s4[3] * .12, s4[1] + s4[3] * .14), v = sm(.52, .6, u);
    const p = [mix(mix(A[0], B[0], v), C[0], guarda), mix(mix(A[1], B[1], v), C[1], guarda) - Math.sin(v * Math.PI) * kh * .08 * (1 - guarda)];
    ambar(p, Math.max(6, kw * .016), sm(.88, .98, u), u, llega, v <= 0);
  }
  renglones(PLANO, G.pie[0], G.pad, G.arriba + G.fAlto + G.fTam * 1.1, G.pTam, GRIS, sm(.04, .12, u) * (1 - sm(.9, .96, u)), 1.2);
  return pr(L, 0, 0);
}
function ambar(p, r, vuelo, u, o = 1, quieto = 1, lado = 0) {
  const x = lado ? mix(p[0] + lado * sm(0, .3, vuelo), META[0], sm(.52, 1, vuelo)) : mix(p[0], META[0], vuelo);
  const y = lado ? mix(p[1], META[1], sm(.05, .62, vuelo)) : mix(p[1], META[1], vuelo) - Math.sin(vuelo * Math.PI) * H * .05;
  const a = ctx.globalAlpha; ctx.globalAlpha = 1; aguarda(x, y, mix(r * CAM.k, META[2], vuelo), o * (vuelo > 0 ? 1 : VEL), u * 12, quieto && vuelo <= 0); ctx.globalAlpha = a;
}
function icono(i, x, y, s, o = 1, punto = 1) {
  if (o <= 0) return; ctx.save(); ctx.globalAlpha = o; ctx.translate(x - s / 2, y - s / 2); ctx.scale(s / 100, s / 100);
  ctx.beginPath(); ctx.roundRect(0, 0, 100, 100, 22.5); ctx.fillStyle = '#000'; ctx.fill(); ctx.strokeStyle = 'rgba(214,208,255,.2)'; ctx.lineWidth = 100 / s; ctx.stroke(); ctx.fillStyle = '#fff';
  if (i === 0) { ctx.beginPath(); ctx.moveTo(30, 27); ctx.arcTo(30, 22, 35, 22, 5); ctx.lineTo(65, 22); ctx.arcTo(70, 22, 70, 27, 5); ctx.lineTo(70, 79); [[63.33, 74], [56.67, 79], [50, 74], [43.33, 79], [36.67, 74], [30, 79]].forEach(q => ctx.lineTo(q[0], q[1])); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(39.5, 48); ctx.lineTo(60.5, 48); ctx.moveTo(39.5, 60.5); ctx.lineTo(51.5, 60.5); ctx.strokeStyle = '#000'; ctx.lineWidth = 6.5; ctx.lineCap = 'round'; ctx.stroke(); }
  else if (i === 1) { ctx.beginPath(); ctx.arc(48, 52, 20, 0, 7); ctx.strokeStyle = '#fff'; ctx.lineWidth = 12.5; ctx.stroke(); }
  else [[25, 25, 28], [25, 44, 50], [25, 63, 50]].forEach(b => { ctx.beginPath(); ctx.roundRect(b[0], b[1], b[2], 12.5, 6.25); ctx.fill(); });
  ctx.beginPath(); ctx.arc(70, 30, 14.5, 0, 7); ctx.fillStyle = '#000'; ctx.fill();
  if (punto > 0) { ctx.beginPath(); ctx.arc(70, 30, 9.5, 0, 7); ctx.fillStyle = `rgba(${AMBAR},${punto})`; ctx.fill(); }
  ctx.restore();
}
const V = [[.06, .33], [.33, .66], [.66, .97]], APPS = [finanzas, agentes, codigo];
function pinta(t) {
  if (!api.viva || !G) return; t = lim(t);
  const { z, dock, ds, des, fila, Sf, eje } = G;
  if (CAJAS) CAJAS.length = 0; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H); ctx.lineCap = ctx.lineJoin = 'round'; ctx.globalAlpha = 1; VEL = 1; CAM = QUIETA;
  let act = -1, u = 0; for (let i = 0; i < 3; i++) if (t >= V[i][0] && t < V[i][1]) { act = i; u = (t - V[i][0]) / (V[i][1] - V[i][0]); }
  const hecho = t >= V[2][1] ? 3 : act < 0 ? 0 : act, sube = sm(.972, .996, t);
  frase(t, sm(.01, .05, t));
  for (let i = 0; i < 3; i++) {
    if (i < hecho) icono(i, mix(dock[i][0], fila[i][0], sube), mix(dock[i][1], fila[i][1], sube), mix(ds, Sf, sube));
    else if (i > act || act < 0) { const k = sm(.004 + i * .006, .05 + i * .004, t), d = des[i], x = mix(d[0], dock[i][0], k) + Math.sin(k * Math.PI) * (i - 1) * W * .03, y = mix(d[1], dock[i][1], k); destello(x, y, mix(d[2], ds * .95, k), 1); }
  }
  let luz = [W / 2, H * .62];
  if (act >= 0) {
    const propio = act === 2, crece = sm(0, .1, u), enc = propio ? 0 : sm(.93, 1, u), d = dock[act], e = u < .5 ? [z.cx, z.cy] : eje[act], k = mix(.04, 1, crece) * mix(1, eje[act][2], enc);
    const cx = mix(mix(d[0], e[0], crece), d[0], enc), cy = mix(mix(d[1], e[1], crece), d[1], enc);
    META = [d[0] + ds * .2, d[1] - ds * .2, ds * .095];
    destello(cx, cy, ds * mix(.95, 5, crece), 1 - sm(.25, .8, crece));
    CAM = { k, cx: e[0], cy: e[1], ox: cx, oy: cy }; VEL = sm(.2, .75, crece) * (1 - sm(.6, 1, enc));
    const l = APPS[act](u, z); CAM = QUIETA; VEL = 1; ctx.globalAlpha = 1; luz = [mix(luz[0], l[0], crece * (1 - enc)), mix(luz[1], l[1], crece * (1 - enc))];
    if (enc > 0) icono(act, cx, cy, ds, sm(.55, .95, enc), sm(.98, 1, u));
  }
  lamp.style.transform = `translate(${luz[0].toFixed(1)}px,${luz[1].toFixed(1)}px)`; lamp.style.opacity = sm(.01, .06, t).toFixed(3);
  const fin = t >= .999; imgs.forEach((im, i) => { if (im._v !== fin) { im._v = fin; im.style.visibility = fin ? 'visible' : 'hidden'; } });
}
return api;
}
