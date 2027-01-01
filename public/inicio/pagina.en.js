const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const raiz = document.documentElement, calma = matchMedia('(prefers-reduced-motion: reduce)');
const anima = () => raiz.classList.contains('anima');
const RUTAS = {"OASIS_imagotipo-gradient-white.svg":"/inicio/OASIS_imagotipo-gradient-white.svg?v=1503d9c701","OASIS_isotipo-gradient-17.svg":"/inicio/OASIS_isotipo-gradient-17.svg?v=27c51bad6a","agentes.svg":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgcng9IjIyLjUiIGZpbGw9IiMwMDAiLz48Y2lyY2xlIGN4PSI0OCIgY3k9IjUyIiByPSIyMCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjEyLjUiLz48Y2lyY2xlIGN4PSI3MCIgY3k9IjMwIiByPSIxNC41IiBmaWxsPSIjMDAwIi8+PGNpcmNsZSBjeD0iNzAiIGN5PSIzMCIgcj0iOS41IiBmaWxsPSIjZjZiNjU2Ii8+PC9zdmc+Cg==","arismendy-store-simbolo.png":"/inicio/arismendy-store-simbolo.png?v=bb72324b28","canaima.webp":"/inicio/canaima.webp?v=49440066ca","codigo.svg":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgcng9IjIyLjUiIGZpbGw9IiMwMDAiLz48ZyBmaWxsPSIjZmZmIj48cmVjdCB4PSIyNSIgeT0iMjUiIHdpZHRoPSIyOCIgaGVpZ2h0PSIxMi41IiByeD0iNi4yNSIvPjxyZWN0IHg9IjI1IiB5PSI0NCIgd2lkdGg9IjUwIiBoZWlnaHQ9IjEyLjUiIHJ4PSI2LjI1Ii8+PHJlY3QgeD0iMjUiIHk9IjYzIiB3aWR0aD0iNTAiIGhlaWdodD0iMTIuNSIgcng9IjYuMjUiLz48L2c+PGNpcmNsZSBjeD0iNzAiIGN5PSIzMCIgcj0iMTQuNSIgZmlsbD0iIzAwMCIvPjxjaXJjbGUgY3g9IjcwIiBjeT0iMzAiIHI9IjkuNSIgZmlsbD0iI2Y2YjY1NiIvPjwvc3ZnPgo=","colivri-celular.webp":"/inicio/colivri-celular.webp?v=6aee09118f","colivri.webp":"/inicio/colivri.webp?v=8196185a5b","creditop-capas.webp":"/inicio/creditop-capas.webp?v=a209559cf1","creditop-componentes.webp":"/inicio/creditop-componentes.webp?v=43b02dcc3a","creditop-isotipo.svg":"/inicio/creditop-isotipo.svg?v=5fd78ad6d2","creditop-telefono.webp":"/inicio/creditop-telefono.webp?v=f58e2778c9","dinero.svg":"data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIj48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgcng9IjIyLjUiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNMzAgMjdhNSA1IDAgMCAxIDUtNWgzMGE1IDUgMCAwIDEgNSA1djUybC02LjY3LTUtNi42NiA1LTYuNjctNS02LjY3IDUtNi42Ni01LTYuNjcgNXoiIGZpbGw9IiNmZmYiLz48cGF0aCBkPSJNMzkuNSA0OGgyMU0zOS41IDYwLjVoMTIiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLXdpZHRoPSI2LjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPjxjaXJjbGUgY3g9IjcwIiBjeT0iMzAiIHI9IjE0LjUiIGZpbGw9IiMwMDAiLz48Y2lyY2xlIGN4PSI3MCIgY3k9IjMwIiByPSI5LjUiIGZpbGw9IiNmNmI2NTYiLz48L3N2Zz4K","edificio.webp":"/inicio/edificio.webp?v=9621a0afa3","gpu.webp":"/inicio/gpu.webp?v=63a0608d35","imagine-favicon.ico":"/inicio/imagine-favicon.ico?v=cde12f64d0","inter-latin-opsz.woff2":"/inicio/inter-latin-opsz.woff2?v=bedb874fcb","pepper.svg":"/inicio/pepper.svg?v=2c18d09177","redes-barrido.webp":"/inicio/redes-barrido.webp?v=1045c5d079","redes-vertical.webp":"/inicio/redes-vertical.webp?v=d07ef724d9","robot-real.webp":"/inicio/robot-real.webp?v=df0c7ce77f","samsam-icon.png":"/inicio/samsam-icon.png?v=4572ac0ee7","samsam.webp":"/inicio/samsam.webp?v=bce3688cf3","simbolo.webp":"/inicio/simbolo.webp?v=adc7faa221","uniandes-escudo.svg":"/inicio/uniandes-escudo.svg?v=ce837067f9","m-redes":"/inicio/datos-redes.js?v=62ea39f4d6","m-colivri":"/inicio/datos-colivri.js?v=100ced89b9","m-real":"/inicio/datos-real.js?v=5b22ccbcb0","m-nuestro":"/inicio/datos-nuestro.js?v=76cd16632c","canaima3d":"/inicio/canaima3d.js?v=f4ffbc5405","simbolo3d":"/inicio/simbolo3d.js?v=2ad1472194","samsam3d":"/inicio/samsam3d.js?v=e25cfe2581","edificio3d":"/inicio/edificio3d.js?v=f608ac5319","gpu3d":"/inicio/gpu3d.js?v=c2de5b5ee3","creditop3d":"/inicio/creditop3d.js?v=23284af2ee","lab3d":"/inicio/lab3d.js?v=01b388d3d6","redes3d":"/inicio/redes3d.js?v=c9bc06d6cd","robot3d":"/inicio/robot3d.js?v=e6397fb3fc","apps":"/inicio/apps.js?v=efe7b690d2"}, cargas = {}, fallo = {};
const espera = (ms, deja) => new Promise(si => { const ya = red => { clearTimeout(r); removeEventListener('online', con); si(red); }, con = () => ya(true), r = setTimeout(ya, ms, false); addEventListener('online', con); if (deja) deja.then(() => ya(false)); }), tras = veces => Math.min(30000, 1000 * 2 ** veces);
const ATASCO = 8000;
function baja(u, veces) {
  if (!window.fetch || !window.AbortController || !window.ReadableStream) return guion(u, veces);
  const c = new AbortController(), T = []; let r; const sigue = () => { clearTimeout(r); r = setTimeout(() => c.abort(), ATASCO); }; sigue();
  const lee = q => q.read().then(p => { if (p.done) return; T.push(p.value); sigue(); return lee(q); });
  return fetch(u, { signal: c.signal, priority: 'low', cache: veces ? 'reload' : 'default' }).then(q => { if (!q.ok) throw Object.assign(new Error(q.status), { firme: q.status >= 400 && q.status < 500 && q.status !== 408 && q.status !== 429 }); return lee(q.body.getReader()); }).finally(() => clearTimeout(r))
    .then(() => { const b = URL.createObjectURL(new Blob(T, { type: 'text/javascript;charset=utf-8' })); return guion(b).catch(() => guion(u, veces)).finally(() => URL.revokeObjectURL(b)); });
}
const guion = (u, veces) => new Promise((si, no) => { const s = document.createElement('script'), mal = () => { clearTimeout(r); s.remove(); no(new Error('no llegó')); }, r = setTimeout(mal, 30000); s.src = veces ? u + '&otra=' + veces : u; s.onload = () => { clearTimeout(r); si(); }; s.onerror = mal; document.head.appendChild(s); });
const carga = n => cargas[n] || (cargas[n] = !RUTAS ? Promise.resolve() : !RUTAS[n] ? Promise.reject(new Error('sin archivo: ' + n)) : baja(RUTAS[n], fallo[n]).catch(e => { cargas[n] = null; fallo[n] = (fallo[n] || 0) + 1; throw Object.assign(new Error('no llegó ' + n), { red: !(e.firme && fallo[n] > 3) }); }));
const rec = f => RUTAS ? RUTAS[f] || '/inicio/' + f : '/inicio/' + f;
const cerca = (n, pantallas = 2, deja) => { const el = RUTAS && $('[data-parte="' + n + '"]'); return !el ? Promise.resolve() : new Promise(si => { const fin = () => { removeEventListener('scroll', mira); si(); }, mira = () => { if (el.getBoundingClientRect().top < innerHeight * pantallas) fin(); }; addEventListener('scroll', mira, { passive: true }); if (deja) deja.then(fin); mira(); }); };
const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const sm = (a, b, x) => { x = lim((x - a) / (b - a)); return x * x * (3 - 2 * x); };
const mix = (a, b, k) => a + (b - a) * k;
const entre = (a, b, k) => Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * k) : a + (b - a) * k;
const rots = [0, 1, 2, 3].map(i => ({ el: $('#rot-' + i), f: '' }));
const escena = $('.escena');
const lamp = $('#lamp'), lienzo = $('#lienzo'), trazo = $('#trazo'), marca = $('#marca');
const E = { tibio: 0, baja: 1, lentos: 0, fijo: false, res: '', en2: '', velo2: '', armado: false, y: scrollY, ys: scrollY, t: 0, raf: 0, vw: 1, vh: 1, medir: true, rodo: 0, luz: '', lx: 0, ly: 0, firma: '', pintado: false, traza: '' };
const pag = el => { const r = el.getBoundingClientRect(); return { x: r.left + scrollX, y: r.top + E.y, w: r.width, h: r.height }; };
const piezas = $$('.pz').map(el => ({ el, pega: $('.pega', el), dice: $('.dice', el), w: +el.dataset.w, entra: +el.dataset.entra || +el.dataset.w - .15, entraM: el.dataset.entraM ? +el.dataset.entraM : null, sale: (el.dataset.sale || (+el.dataset.w + .64) + ',' + (+el.dataset.w + .86)).split(',').map(Number), dsale: el.dataset.diceSale ? el.dataset.diceSale.split(',').map(Number) : null, pies: $$('.pie', el).map(q => ({ el: q, de: q.dataset.de ? +q.dataset.de : -9, a: q.dataset.a ? +q.dataset.a : 99, o: -1 })), top: 0, h: 1, X: 0, alto: 0, s: 0, e: 0, op: -1, opie: -1 }));
const PARTES = [{"n":"portada","c":-2,"escena":true},{"n":"canaima","c":-1,"texto":1,"escena":true},{"n":"diseno","c":0,"texto":2},{"n":"mapa","c":1,"texto":3,"escena":true},{"n":"andes","c":2,"texto":4,"escena":true,"tarjeta":true},{"n":"tienda","c":3,"texto":5,"escena":true},{"n":"oasis","c":4,"texto":6,"ventanas":true},{"n":"robot","c":5,"texto":7,"escena":true,"pasillo":true},{"n":"tesis","c":6,"texto":8,"escena":true},{"n":"samsam","c":6.8,"pausa":true,"sigue":6.92,"texto":9,"escena":true},{"n":"creditop","c":7,"texto":10,"escena":true},{"n":"apps","c":8,"texto":11,"escena":true},{"n":"cierre","c":9,"escena":true},{"n":"pie"}];
const P = {}; for (const p of piezas) P[p.el.dataset.parte] = p;
const ON = k => { for (const q of PARTES) { if (q.n === k) return q.escena !== false && !q.vacia; if (q[k] != null) return q[k] !== false; } return true; };
const TAR = ON('tarjeta') && ON('andes') && ON('tienda'), VEN = ON('ventanas') && ON('andes') && ON('tienda'), SAM = { on: ON('samsam') && PARTES.some(q => q.n === 'samsam' && q.pausa), i: -1 };
for (const q of PARTES) if (q.pausa && P[q.n]) P[q.n].pausa = true;
const sueltos = [];
const suelto = (tau, eps) => { const o = { v: 0, meta: 0, tau, eps }; sueltos.push(o); return o; };
const M = { on: suelto(220, .003), x: suelto(90, .3), y: suelto(90, .3) };
const correo = { p: [0, 0], arriba: 0 };
const GL = { antialias: true, alpha: true, premultipliedAlpha: true };
const FINO = 1.5, MOVIDO = .68, enMarcha = () => { window.ESCENAS_NITIDO = GL.antialias ? 0 : MOVIDO; };
const creaLienzo = () => lienzo.getContext('webgl2', { ...GL, failIfMajorPerformanceCaveat: true }) || (GL.antialias = false, enMarcha(), lienzo.getContext('webgl2', GL));
const conAviso = g => {
  const aviso = 'KHR_parallel_shader_compile'; if (!g || g.getExtension(aviso)) return g;
  const { getExtension, linkProgram, getProgramParameter } = g, ext = { COMPLETION_STATUS_KHR: 0x91B1 }; let marca = null, desde = 0, vista = 0;
  const llego = () => { const t = performance.now(); if (marca && !g.isContextLost()) { if (t - vista < 16) return false; vista = t; if (g.getSyncParameter(marca, g.SYNC_STATUS) !== g.SIGNALED && t - desde < 1e4) return false; g.deleteSync(marca); } marca = null; return true; };
  g.getExtension = n => n === aviso ? ext : getExtension.call(g, n);
  g.linkProgram = p => { linkProgram.call(g, p); if (marca) g.deleteSync(marca); marca = g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE, 0); desde = performance.now(); g.flush(); };
  g.getProgramParameter = (p, q) => q === ext.COMPLETION_STATUS_KHR ? llego() : getProgramParameter.call(g, p, q);
  return g;
};
const MESA = { c: lienzo, g: null, de: null, tex: new Map() }, VISIBLE = Symbol.for('abel.escena.visible');
function turno(mesa, quien) {
  const g = mesa.g; if (!g || mesa.de === quien) return;
  if (mesa.de) { const t = []; for (let i = 0; i < 8; i++) { g.activeTexture(g.TEXTURE0 + i); t.push(g.getParameter(g.TEXTURE_BINDING_2D)); } mesa.tex.set(mesa.de, t); }
  g.bindFramebuffer(g.FRAMEBUFFER, null); g.viewport(0, 0, mesa.c.width, mesa.c.height); g.useProgram(null); g.bindVertexArray(null);
  for (const k of [g.BLEND, g.DEPTH_TEST, g.CULL_FACE, g.SCISSOR_TEST, g.POLYGON_OFFSET_FILL]) g.disable(k);
  g.depthMask(true); g.colorMask(true, true, true, true); g.depthFunc(g.LESS); g.blendFunc(g.ONE, g.ZERO); g.cullFace(g.BACK); g.frontFace(g.CCW);
  const t = mesa.tex.get(quien) || []; for (let i = 0; i < 8; i++) { g.activeTexture(g.TEXTURE0 + i); g.bindTexture(g.TEXTURE_2D, t[i] || null); }
  g.activeTexture(g.TEXTURE0); mesa.de = quien;
}
function olvidan() { lienzo[VISIBLE] = null; ROBOT.firma = REDES.firma = E.firma = INI.firma = SIM.f = FIN.f = ''; if (SIM.mod) SIM.mod.olvida(); for (const k in ESCENAS) ESCENAS[k].firma = ''; }
function toma(quien, estado = quien) {
  turno(MESA, estado); if (E.en === quien) return; if (!E.en && Math.abs(E.y - E.ys) < 2) llega(); E.en = quien;
  const g = MESA.g; if (g && !g.isContextLost()) { g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT); }
  lienzo.style.background = ''; lienzo.style.visibility = 'visible'; olvidan();
}
let llegaT = 0;
function llega() { if (!E.fija) E.bg = resp.style.background = 'none';
  raiz.classList.remove('llega'); void lienzo.offsetWidth; raiz.classList.add('llega'); clearTimeout(llegaT); llegaT = setTimeout(() => raiz.classList.remove('llega'), 320); }
function calla() { if (E.en) { E.en = ''; lienzo.style.visibility = 'hidden'; lienzo.style.background = ''; } }
function muestra(op, tapa = '') {
  const a = op >= 1 ? '' : op.toFixed(2); if (a !== E.op) { E.op = a; lienzo.style.opacity = a; }
  if (tapa !== E.tapa) { E.tapa = tapa; lienzo.style.webkitMaskImage = lienzo.style.maskImage = tapa; }
}
const VERTICAL = 'center / 100% auto no-repeat url("' + rec('redes-vertical.webp') + '")';
new MutationObserver(() => { if (E.en === 'redes' && E.vw < E.vh && /data:image/.test(lienzo.style.background)) lienzo.style.background = VERTICAL; }).observe(lienzo, { attributes: true, attributeFilter: ['style'] });
const INI = { mod: null, lista: false, firma: '', f: '' };
const SIM = { mod: null, lista: false, f: '', foto: null }, TOPE = suelto(240, .002), CARTEL = $('#cartel');
let fotoN = 0;
function foto(si) { if (SIM.foto === si) return; SIM.foto = si; const n = ++fotoN, pon = () => { if (n === fotoN) CARTEL.style.visibility = si ? 'visible' : 'hidden'; };
  if (si || !SIM.lista) pon(); else requestAnimationFrame(() => requestAnimationFrame(pon)); }
const ENTREGA = -1;
const tCanaima = v => v < 0 ? .594 * lim(v + 1) : v < 1 ? .594 + .256 * v : .85 + .15 * tramo(1, 1.24, v);
const MAPA = {"alto":0.8701,"venezuela":[[0.399,0.028],[0.393,0.032],[0.373,0.041],[0.37,0.053],[0.381,0.079],[0.379,0.098],[0.363,0.127],[0.362,0.144],[0.376,0.168],[0.384,0.175],[0.396,0.173],[0.403,0.166],[0.411,0.148],[0.41,0.136],[0.399,0.119],[0.395,0.105],[0.392,0.083],[0.408,0.071],[0.458,0.056],[0.47,0.046],[0.458,0.032],[0.457,0.024],[0.465,0.015],[0.472,0.019],[0.484,0.041],[0.496,0.049],[0.522,0.051],[0.535,0.054],[0.548,0.063],[0.555,0.072],[0.563,0.094],[0.586,0.099],[0.646,0.095],[0.67,0.097],[0.682,0.109],[0.697,0.115],[0.728,0.12],[0.749,0.117],[0.78,0.102],[0.803,0.095],[0.839,0.089],[0.86,0.087],[0.886,0.087],[0.884,0.09],[0.851,0.096],[0.847,0.106],[0.865,0.13],[0.874,0.136],[0.88,0.129],[0.888,0.128],[0.904,0.131],[0.918,0.138],[0.943,0.155],[0.949,0.163],[0.941,0.171],[0.935,0.181],[0.927,0.203],[0.93,0.208],[0.946,0.203],[0.959,0.201],[0.984,0.202],[0.994,0.205],[1.0,0.213],[0.995,0.221],[0.973,0.236],[0.964,0.245],[0.958,0.255],[0.96,0.262],[0.972,0.274],[0.972,0.281],[0.96,0.293],[0.951,0.297],[0.938,0.3],[0.933,0.306],[0.934,0.321],[0.931,0.329],[0.924,0.339],[0.929,0.352],[0.953,0.38],[0.957,0.395],[0.945,0.409],[0.935,0.417],[0.917,0.425],[0.899,0.43],[0.863,0.439],[0.848,0.446],[0.84,0.459],[0.834,0.46],[0.824,0.45],[0.813,0.446],[0.79,0.446],[0.774,0.443],[0.749,0.433],[0.747,0.437],[0.765,0.457],[0.774,0.475],[0.779,0.509],[0.788,0.521],[0.808,0.525],[0.815,0.528],[0.815,0.534],[0.808,0.539],[0.788,0.549],[0.781,0.556],[0.778,0.565],[0.767,0.573],[0.736,0.589],[0.722,0.599],[0.71,0.612],[0.704,0.614],[0.697,0.604],[0.689,0.604],[0.669,0.611],[0.657,0.608],[0.639,0.594],[0.632,0.589]],"frontera":[[0.399,0.028],[0.393,0.031],[0.373,0.037],[0.356,0.051],[0.328,0.088],[0.317,0.108],[0.312,0.13],[0.307,0.144],[0.296,0.161],[0.298,0.168],[0.316,0.172],[0.326,0.181],[0.338,0.204],[0.342,0.221],[0.341,0.251],[0.346,0.265],[0.364,0.28],[0.382,0.284],[0.421,0.281],[0.44,0.282],[0.458,0.286],[0.471,0.296],[0.491,0.322],[0.518,0.329],[0.577,0.325],[0.598,0.327],[0.602,0.333],[0.599,0.344],[0.587,0.368],[0.582,0.384],[0.581,0.408],[0.583,0.422],[0.589,0.443],[0.595,0.454],[0.606,0.468],[0.604,0.479],[0.588,0.495],[0.589,0.506],[0.608,0.522],[0.618,0.539],[0.629,0.576],[0.632,0.589]],"colombia":[[0.399,0.028],[0.4,0.024],[0.402,0.009],[0.398,0.003],[0.383,0.0],[0.373,0.005],[0.355,0.021],[0.338,0.033],[0.306,0.052],[0.287,0.058],[0.264,0.056],[0.252,0.062],[0.241,0.08],[0.233,0.083],[0.219,0.072],[0.208,0.073],[0.189,0.089],[0.181,0.107],[0.175,0.143],[0.168,0.157],[0.152,0.163],[0.145,0.168],[0.141,0.177],[0.133,0.184],[0.112,0.197],[0.108,0.208],[0.113,0.226],[0.108,0.225],[0.089,0.204],[0.084,0.204],[0.089,0.226],[0.084,0.241],[0.062,0.265],[0.06,0.28],[0.077,0.303],[0.082,0.314],[0.078,0.324],[0.079,0.332],[0.086,0.344],[0.087,0.353],[0.082,0.364],[0.082,0.375],[0.085,0.397],[0.085,0.411],[0.081,0.432],[0.083,0.441],[0.094,0.445],[0.091,0.458],[0.073,0.491],[0.062,0.506],[0.048,0.518],[0.038,0.524],[0.022,0.53],[0.017,0.537],[0.018,0.554],[0.014,0.561],[0.0,0.566],[0.003,0.574],[0.025,0.592],[0.042,0.602],[0.068,0.615],[0.077,0.622],[0.079,0.628],[0.089,0.633],[0.118,0.639],[0.13,0.638],[0.136,0.632],[0.148,0.635],[0.181,0.653],[0.197,0.66],[0.212,0.663],[0.223,0.672],[0.24,0.696],[0.252,0.707],[0.27,0.716],[0.281,0.725],[0.296,0.743],[0.301,0.754],[0.303,0.768],[0.311,0.775],[0.335,0.779],[0.35,0.778],[0.37,0.769],[0.38,0.768],[0.392,0.774],[0.4,0.775],[0.416,0.771],[0.43,0.775],[0.456,0.792],[0.458,0.809],[0.437,0.841],[0.434,0.852],[0.447,0.853],[0.455,0.858],[0.467,0.87],[0.477,0.842],[0.494,0.748],[0.497,0.708],[0.489,0.686],[0.482,0.675],[0.469,0.664],[0.465,0.653],[0.466,0.63],[0.475,0.622],[0.503,0.62],[0.51,0.615],[0.504,0.601],[0.497,0.597],[0.482,0.597],[0.476,0.59],[0.477,0.57],[0.494,0.563],[0.547,0.563],[0.571,0.558],[0.593,0.546],[0.606,0.551],[0.626,0.579],[0.632,0.589]],"bogota":[0.255,0.408]};
const CARACAS = [MAPA.bogota[0] + 7.17 / 19.2, MAPA.bogota[1] - 5.79 / 19.2];
const HM = { baja: [1.1, 1.2], ven: [1.2, 1.41], col: [1.43, 1.62], sube: [1.62, 1.67], otra: [1.67, 1.79], fin: [1.79, 1.89] };
const sMapa = v => { const M = F.mapa; return v < HM.col[0] ? M.v * tramo(HM.ven[0], HM.ven[1], v) : mix(M.v, M.t, tramo(HM.col[0], HM.col[1], v)); };
const enLinea = (pts, largo, s) => { let a = 0, b = largo.length - 1; if (s <= 0) return pts[0]; if (s >= largo[b]) return pts[b]; while (b - a > 1) { const m = (a + b) >> 1; largo[m] <= s ? a = m : b = m; } return entre(pts[a], pts[b], (s - largo[a]) / (largo[b] - largo[a] || 1)); };
const enRuta = s => enLinea(F.mapa.ruta, F.mapa.largo, s), enCurva = k => enLinea(F.cv.pts, F.cv.largo, k * F.cv.t);
const TI = { svg: $('#inicio') }; for (const k of ['mapa', 'mt', 'mh', 'mp', 'cv', 'cm', 'ct', 'cr', 'cp', 'r1', 'r2']) TI[k] = $('.' + k, TI.svg);
function comienzo(v) {
  if (!F) return [0, 0];
  if (!anima()) return F.ini.pc;
  const t = tCanaima(v), C = F.cv, M = F.mapa, tam = E.vw + 'x' + E.vh;
  E.ini = false; const kS = SIM.mod && SIM.lista ? Math.min(lim(v + 2), TOPE.v) : 0;
  foto(ON('portada') && kS <= 0 && v < (SIM.lista ? ENTREGA : -1.1));
  if (v < ENTREGA) {
    if (SIM.mod && SIM.lista) { E.ini = true; toma('simbolo'); muestra(kS > 0 ? 1 : 0); const f = kS.toFixed(4) + tam; if (f !== SIM.f) { SIM.f = f; SIM.mod.pinta({ t: kS }); } }
    else if (!SIM.mod && INI.mod && INI.lista && v > -1.14) { E.ini = true; toma('canaima'); muestra(sm(-1.14, -1.02, v)); const f = '0' + tam; if (f !== INI.firma) { INI.firma = f; INI.mod.pinta({ t: 0 }); } }
  } else if (v < 1.3 && INI.mod && INI.lista) { E.ini = true; toma('canaima'); muestra(1); const f = t.toFixed(4) + tam; if (f !== INI.firma) { INI.firma = f; INI.mod.pinta({ t }); } }
  if (!E.ini && (E.en === 'canaima' || E.en === 'simbolo')) calla();
  const { s, k1, k2 } = trazos(v);
  enciende(sm(HM.ven[1] - .03, HM.ven[1] + .01, v), sm(HM.col[1] - .03, HM.col[1] + .01, v));
  if (v <= .6) return entre(F.ini.pc, C.V, sm(.36, .6, v));
  if (v <= HM.baja[0]) return enCurva(k1);
  if (v <= HM.ven[0]) return entre(C.B, M.ruta[0], sm(HM.baja[0], HM.baja[1], v));
  if (v <= HM.sube[0]) return enRuta(s);
  if (v <= HM.otra[0]) return entre(M.ruta[M.ruta.length - 1], C.V, sm(HM.sube[0], HM.sube[1], v));
  if (v <= HM.fin[0]) return enCurva(k2);
  return entre(C.B, F.piso3, sm(HM.fin[0], 1.96, v));
}
function trazos(v, tenue = '') {
  const t = tCanaima(v), C = F.cv, M = F.mapa;
  const fin = 1 - sm(HM.fin[0], HM.fin[1], v), ve = sm(.68, .727, t) * fin, traza = sm(.709, .755, t), k1 = sm(.753, .843, t), k2 = sm(HM.otra[0], HM.otra[1], v);
  const man = sm(.71, .744, t) * (1 - sm(.85, .91, t)), r2 = sm(.742, .755, t), otra = v > 1.4, pk = otra ? k2 : k1;
  const pop = otra ? sm(HM.otra[0] - .02, HM.otra[0] + .01, v) * (1 - sm(HM.otra[1] - .01, HM.otra[1] + .03, v)) : sm(.751, .764, t) * (1 - sm(.84, .863, t));
  const s = sMapa(v), cola = Math.min(s, M.punta * (1 - sm(HM.col[1] - .03, HM.col[1] + .02, v))), vm = v >= HM.ven[0] && ON('mapa') ? fin : 0;
  const f = [tenue, ve.toFixed(2), traza.toFixed(3), man.toFixed(2), r2.toFixed(2), pk.toFixed(4), pop.toFixed(2), s.toFixed(1), cola.toFixed(1), vm.toFixed(2), E.vw + 'x' + E.vh].join();
  if (f !== INI.f) { INI.f = f;
    TI.svg.style.opacity = tenue; TI.svg.style.display = ve > 0 ? 'block' : 'none'; TI.svg.style.visibility = ve > 0 ? 'visible' : 'hidden';
    if (ve > 0) {
      TI.cv.style.opacity = ve.toFixed(2); TI.ct.style.strokeDashoffset = (1 - traza).toFixed(3); TI.ct.style.visibility = traza > 0 ? 'inherit' : 'hidden';
      TI.cm.style.opacity = man.toFixed(2); TI.r2.style.opacity = r2.toFixed(2);
      const q = enCurva(pk); TI.cp.style.opacity = pop.toFixed(2); TI.cp.setAttribute('transform', `translate(${q[0].toFixed(1)} ${q[1].toFixed(1)})`);
      TI.mapa.style.display = vm > 0 ? '' : 'none';
      if (vm > 0) { TI.mapa.style.opacity = vm.toFixed(2); TI.mt.style.strokeDasharray = s.toFixed(1) + ' ' + (M.t + 8).toFixed(0);
        TI.mp.style.strokeDasharray = TI.mh.style.strokeDasharray = cola.toFixed(1) + ' ' + (M.t + 8).toFixed(0); TI.mp.style.strokeDashoffset = TI.mh.style.strokeDashoffset = (cola - s).toFixed(1);
        TI.mp.style.visibility = TI.mh.style.visibility = cola > .5 ? 'inherit' : 'hidden'; }
    }
  }
  return { s, k1, k2 };
}
const GRIS = { el: null, de: null }, H1 = $('.portada h1');
function enciende(v, k) {
  if (!GRIS.el) { GRIS.el = $$('b', P.mapa.dice); GRIS.de = (getComputedStyle(P.mapa.dice).color.match(/[\d.]+/g) || [160, 160, 170]).slice(0, 3).map(Number); }
  [v, k].forEach((x, i) => { const el = GRIS.el[i]; if (!el) return; const q = Math.round(x * 20) / 20; if (el._q === q) return; el._q = q; el.style.color = q >= 1 ? '' : 'rgb(' + GRIS.de.map(g => Math.round(g + (255 - g) * q)).join(' ') + ')'; });
}
function luzTienda(vw, vh, ancha) { const g = ESCENAS.gpu; return g.mod && g.lista ? g.mod.luz(1) : ancha ? [.669 * vw, .5 * vh] : [.5 * vw, .667 * vh]; }
function luzPiso(vw, vh, ancha) { const e = ESCENAS.edificio, q = e.mod && e.lista && e.mod.tercerPiso ? e.mod.tercerPiso(1) : null; return q ? [q.x + q.ancho / 2, q.y + q.alto / 2] : ancha ? [.36 * vw, .5 * vh] : [.5 * vw, .66 * vh]; }
const W1 = 4.62, W2 = 5.8;
const PAS = { it: -1, v: 5.9, px: 0, xa: 0, xb: 0, a: .23, b: .77, en: false, vf: '', c: [0, 0] };
const veloEl = $('#velo');
const pasListo = () => { const e = ESCENAS.edificio; return !!(e.mod && e.lista && !e.cayo) && ON('pasillo'); };
const pasA = () => pasListo() ? PAS.a : .5, pasB = () => pasListo() ? PAS.b : .5;
function resplandor(op) {
  const a = op <= .004 ? '' : Math.min(1, op).toFixed(2); if (a === PAS.vf) return; PAS.vf = a;
  if (!a) { veloEl.style.visibility = 'hidden'; return; }
  if (!PAS.fondo && typeof Edificio3D === 'function') { PAS.fondo = true; veloEl.style.background = Edificio3D.VELO; }
  veloEl.style.opacity = a; veloEl.style.visibility = 'visible';
}
function pasillo(w, S, nx, ny) {
  const p = E.pas, e = ESCENAS.edificio;
  if (!(p > 0 && p < 1) || !REDES.mod) { PAS.en = false; return false; }
  PAS.en = true; const A = pasA(), B = pasB(), tam = E.vw + 'x' + E.vh + E.res;
  if (p < A) {
    const k = p / A, o = { ...S.col }; o.zoom *= 1 - .3 * k * k; o.mira = [o.mira[0], o.mira[1] + 120 * k * k, o.mira[2]]; o.separa = 640; o.velo = 0; o.luz = l.suelo(o, nx, ny, PEPPER[1]);
    E.velo = sm(.2, 1, k);
    if (E.fijo) calla(); else { toma('lab'); muestra(1); const f = 'pasA' + k.toFixed(4) + tam; if (f !== E.firma) { E.firma = f; l.pinta([o]); } }
  } else if (p < B) {
    const k = (p - A) / (B - A);
    E.velo = Math.max(1 - sm(0, .07, k), sm(.93, 1, k));
    toma('pasillo', 'edificio'); muestra(1); const f = 'pasB' + k.toFixed(4) + tam; if (f !== E.firma) { E.firma = f; e.mod.pinta({ t: k, tramo: 'pasillo' }); }
  } else {
    const k = (p - B) / (1 - B);
    if (S.red) { toma('redes'); muestra(1); redes(0, S.red); } else calla();
    E.velo = 1 - sm(0, .9, k);
  }
  return true;
}
const tramo = (a, b, x) => lim((x - a) / (b - a));
const ROBOT = { luz: [-245, 150, -140], mod: null, lista: false, firma: '' }, REDES = { mod: null, lista: false, firma: '' };
const sinDes = o => { const { ex, ey } = l.medida(o), R = l.radio(o.m), d = o.des || [0, 0], c = Math.cos(o.az), s = Math.sin(o.az), ce = Math.cos(o.el), se = Math.sin(o.el), a = d[0] * R / ex, b = d[1] * R / ey, { des, m, ...r } = o; r.mira = [o.mira[0] - c * a - s * se * b, o.mira[1] - ce * b, o.mira[2] - s * a + c * se * b]; return r; };
function camRobot(t) {
  const V = VISTAS[F.ancha ? 'ancha' : 'alta'], a = ROBOT.mod.camara(Math.min(t, .6)), k = sm(.6, 1, t);
  const A = { m: 1, az: a.az, el: a.el, zoom: a.zoom * mix(V.robot.zoom, V.robot.zoom2, sm(0, .3, t)), mira: a.mira, des: V.robot.des, luz: a.luz, foco: [-244, 100, -177], alcance: a.alcance, brillo: a.brillo, base: a.base };
  if (!k) return A;
  const o = entre2(A, { ...V.lejos, luz: PEPPER, foco: PEPPER }, k); o.zoom = A.zoom * Math.pow(V.lejos.zoom / A.zoom, k); return o;
}
function robot(t, camara) {
  const { foco, ...cam } = camara, f = t.toFixed(4) + JSON.stringify(cam) + E.vw + 'x' + E.vh + E.res;
  if (f === ROBOT.firma) return;
  ROBOT.firma = f; ROBOT.mod.pinta({ t, camara: sinDes(cam), luz: cam.luz });
}
const tRobot = w => w < 4.16 ? .3 * tramo(3.98, 4.16, w) : w < 4.36 ? .3 + .3 * tramo(4.16, 4.36, w) : .6 + .4 * tramo(4.36, W1, w);
const tRedes = w => w < 5.2 ? .3 * tramo(4.92, 5.2, w) : w < 5.42 ? .3 + .05 * tramo(5.2, 5.42, w) : w < 5.74 ? .35 + .4 * tramo(5.42, 5.74, w) : .75 + .25 * tramo(5.74, W2, w);
function camRedes(t) { const V = VISTAS[F.ancha ? 'ancha' : 'alta'], a = REDES.mod.camara(t); return { m: 0, az: a.az, el: a.el, zoom: a.zoom * V.redes.zoom, mira: a.mira, des: V.redes.des, luz: a.luz, alcance: a.alcance, brillo: a.brillo, base: a.base, grosor: a.grosor, separa: 0 }; }
function redes(t, camara) {
  const f = t.toFixed(4) + camara.zoom.toFixed(4) + E.vw + 'x' + E.vh + E.res;
  if (f === REDES.firma) return;
  REDES.firma = f; REDES.mod.pinta({ t, camara: sinDes(camara), luz: camara.luz });
}
const tCreditop = v => v < 7.6 ? .87 * tramo(6.92, 7.6, v) : v < 7.8 ? .87 + .05 * tramo(7.6, 7.8, v) : .92 + .08 * tramo(7.8, 7.93, v);
const HR = { tar: [2.74, 2.98], gpu: [2.98, 3.98], ven: [3.98, 4.4], logo: [4.4, 4.78], entra: [4.78, 4.97], velo: [4.97, 5.1] };
const en = (h, v) => v >= h[0] && v < h[1] ? 1 : 0;
const kGpu = t => F && F.ancha ? (TAR ? sm(.03, .14, t) : 1) * (1 - sm(.4, .56, t)) : 0, correGpu = t => .05 * kGpu(t), camaraGpu = (g, t) => { const c = g.mod.camara(t), k = kGpu(t); return { ...c, zoom: c.zoom * (1 - .12 * k), mira: [c.mira[0] + .05 * k, c.mira[1]] }; };
function camGpu(e, t) { return kGpu(t) ? { camara: camaraGpu(e, t) } : null; }
function luzGpu(g, t) { if (!kGpu(t)) return g.mod.luz(t); const c = camaraGpu(g, t); return g.mod.luz(t, { zoom: c.zoom, mira: c.mira }); }
const tVentanas = v => v < HR.logo[0] ? .7 * tramo(HR.ven[0], HR.ven[1], v) : v < HR.logo[1] ? .7 + .072 * tramo(HR.logo[0], HR.logo[1], v) : .772 + .228 * tramo(HR.entra[0], HR.entra[1], v);
function logoOasis(q, k, op) {
  const f = op > .01 ? [k.toFixed(3), op.toFixed(2), q ? q.x.toFixed(0) + ',' + q.y.toFixed(0) + ',' + q.alto.toFixed(1) : '', E.vw, E.vh].join() : '';
  if (f === E.mk) return; E.mk = f; marca.style.visibility = f ? 'visible' : 'hidden'; if (!f) return;
  const W = marca.offsetWidth || 1, H = W * .798, alta = E.vw < E.vh, po = P.oasis, G = !po ? 1 : alta ? .62 : .7,
    e = q ? mix(q.alto / H, G, k) : G, sx = !po ? E.vw * (alta ? .5 : .15) : po.dice.getBoundingClientRect().left + W * G / 2, sy = !po ? E.vh * (alta ? .275 : .225) : po.X + po.alto + E.vh * (alta ? .022 : .035) + H * G / 2, x = q ? mix(q.x + q.ancho / 2, sx, k) : sx, y = q ? mix(q.y + q.alto / 2, sy, k) : sy;
  marca.style.opacity = op.toFixed(2); marca.style.transform = `translate(${(x - W * e / 2).toFixed(1)}px, ${(y - H * e / 2).toFixed(1)}px) scale(${e.toFixed(4)})`;
}
function trasVentanas(e, t) { const m = ESCENAS.edificio.mod, kk = tramo(HR.logo[0], HR.logo[1], E.v), s = sm(0, .35, kk) * (1 - sm(.68, 1, kk)); logoOasis(m.oasis ? m.oasis(t) : null, s, Math.min(1, s * 6)); }
const ALTA = 'calc(50vw - 71.11vh) 100% / auto 66.667vh';
const ESCENAS = {
  edificio: { parte: 'andes', crea: () => Edificio3D(lienzo, { transparente: true, gl: MESA.g }), t: v => tramo(1.86, 2.72, v), ve: v => (F && !F.ancha ? sm(1.92, 1.97, v) : sm(1.85, 1.9, v)) * (TAR ? (v < HR.tar[0] ? 1 : 0) : 1 - sm(2.72, 2.82, v)), img: () => 'edificio.webp', alta: '0 72% / 160% auto', ancha: '0 center / 68vw auto' },
  tarjeta: { usa: 'edificio', t: v => tramo(HR.tar[0], HR.tar[1], v), ve: v => TAR ? en(HR.tar, v) : 0, mas: { tramo: 'tarjeta' }, img: () => 'edificio.webp', alta: '0 72% / 160% auto', ancha: '0 center / 68vw auto' },
  gpu: { parte: 'tienda', crea: () => Gpu3D(lienzo, { transparente: true, gl: MESA.g, alRespaldo: () => cae('gpu') }), t: v => VEN ? .85 * tramo(HR.gpu[0], HR.gpu[1], v) : tramo(TAR ? HR.gpu[0] : 2.84, 3.86, v),
    ve: v => (TAR ? (v >= HR.gpu[0] ? 1 : 0) : sm(2.82, 2.86, v)) * (VEN ? (v < HR.gpu[1] ? 1 : 0) : 1 - sm(3.88, 3.96, v)), img: () => 'gpu.webp', mas: camGpu, alta: '-41vw 74% / 138% auto', ancha: 'calc(50% + 5vw) center / 88% auto' },
  ventanas: { usa: 'edificio', t: tVentanas, ve: v => VEN ? en([HR.ven[0], HR.entra[1]], v) : 0, mas: { tramo: 'ventanas' }, img: () => 'edificio.webp', alta: '0 72% / 160% auto', ancha: '30vw center / 74vw auto', tras: trasVentanas, fuera: () => { if (VEN) logoOasis(null, 0, 0); } },
  samsam: { parte: 'samsam', crea: () => Samsam3D(lienzo, { gl: MESA.g, alRespaldo: () => cae('samsam') }), t: () => lim(E.sam), ve: () => SAM.on && E.sam > 0 && E.sam < 1 ? 1 : 0, mas: () => ({ fondo: 0, redes: REDES.mod && l && F ? camRedes(1) : undefined }), negro: true, img: () => 'samsam.webp', alta: ALTA },
  creditop: { parte: 'creditop', crea: () => Creditop3D(lienzo, { gl: MESA.g, alRespaldo: () => cae('creditop') }), t: tCreditop, ve: v => (SAM.on ? (v >= 6.92 ? 1 : 0) : sm(6.9, 6.96, v)) * (1 - sm(8, 8.02, v)), mas: { fondo: 0 }, negro: true,
    img: t => t < .5 ? 'creditop-telefono.webp' : t < .76 ? 'creditop-capas.webp' : 'creditop-componentes.webp', alta: ALTA, tras: ritmoCreditop, fuera: sinCreditop },
};
for (const k in ESCENAS) Object.assign(ESCENAS[k], { mod: null, lista: false, cayo: false, firma: '', dentro: false });
const cae = k => { ESCENAS[k].cayo = true; pide(); };
const resp = $('#resp'), RESP_ROBOT = ['right 9vw top / auto 62vh', 'center 3vh / auto 32vh'];
function escenas(v) {
  let act = '', fija = '', mas = 0;
  if (anima() && F) {
    const ve = {}; for (const k in ESCENAS) { ve[k] = Math.round(ESCENAS[k].ve(v) * 50) / 50; if (ve[k] > mas) { mas = ve[k]; act = k; } }
    for (const k in ESCENAS) {
      const e = ESCENAS[k], m = e.usa ? ESCENAS[e.usa] : e;
      if (k !== act) { if (e.dentro) { e.dentro = false; e.firma = ''; e.fuera && e.fuera(); } continue; }
      const t = e.t(v); e.dentro = true;
      if (!m.mod || !m.lista || m.cayo) { fija = `${F.ancha ? e.ancha || 'center / contain' : e.alta} no-repeat url("${rec(e.img(t))}")|${e.negro ? 1 : 0}|${mas}`; e.fuera && e.fuera(true); calla(); continue; }
      toma(k, e.usa || k); muestra(mas);
      const f = t.toFixed(4) + E.vw + 'x' + E.vh + (e.usa ? '' : ''); if (f === e.firma) { e.tras && e.usa && e.tras(m, t); continue; } e.firma = f;
      m.mod.pinta({ t, ...(typeof e.mas === 'function' ? e.mas(m, t) : e.mas) }); e.tras && e.tras(m, t);
    }
  }
  if (!fija && !act && anima() && F && !ROBOT.lista && (ROBOT.mod || (!E.armado && ON('robot'))) && v >= HR.velo[0] && v < 5.42) fija = `${F.ancha ? RESP_ROBOT[0] : RESP_ROBOT[1]} no-repeat url("${rec('robot-real.webp')}")|2|${(1 - sm(5.3, 5.42, v)).toFixed(2)}`;
  if (!fija && !act && anima() && F && !INI.lista && ON('canaima') && v >= -1.1 && v < .6) fija = `${F.ancha ? 'right 3vw center / auto 64vh' : 'center 78% / 88% auto'} no-repeat url("${rec('canaima.webp')}")|0|${(sm(-1.1, -1, v) * (1 - sm(.5, .6, v))).toFixed(2)}`;
  E.resLab = false;
  if (!fija && !act && anima() && F && v >= 5.42 && v < 6.8 && !(E.sam > 0)) { const pasa = E.pas > 0 && E.pas < 1;
    const retirado = E.fijo && v >= W1 + 1 && (E.pas < 0 ? v < 5.9 : E.pas < pasA());
    E.resLab = !l || (REDES.mod && !REDES.lista) || (pasa && ESCENAS.edificio.mod && !ESCENAS.edificio.lista);
    if (E.resLab || retirado) {
      const fase = retirado ? 0 : pasa ? (E.pas < pasA() ? 0 : E.pas < pasB() ? 1 : 2) : v < 5.9 ? 0 : 2;
      fija = (fase === 0 ? `center / contain no-repeat url("${rec(F.ancha ? 'colivri.webp' : 'colivri-celular.webp')}")` : fase === 1 ? `${F.ancha ? 'center / contain' : '0 72% / 160% auto'} no-repeat url("${rec('edificio.webp')}")` : F.ancha ? `calc(50% + 14vw) 28% / 62% auto no-repeat url("${rec('redes-barrido.webp')}")` : VERTICAL) + '|0|1'; } }
  if (fija !== E.fija) { E.fija = fija; const [bg, negro, op] = fija.split('|'); resp.style.visibility = fija ? 'visible' : 'hidden'; if (fija) { if (bg !== E.bg) E.bg = resp.style.background = bg; resp.classList.toggle('negro', negro === '1'); resp.style.opacity = op;
    const m = negro === '2' ? 'linear-gradient(#000 62%, transparent 96%) ' + bg.slice(0, bg.indexOf(' no-repeat')) + ' no-repeat' : ''; resp.style.webkitMask = resp.style.mask = m; } }
  return !!act;
}
const CR = { b: null, de: null, f: '' };
function ritmoCreditop(e, t) {
  const p = P.creditop, k = e.mod.ritmo(t); if (!CR.b) { CR.b = $$('b', p.dice); CR.de = (getComputedStyle(p.dice).color.match(/[\d.]+/g) || [160, 160, 170]).slice(0, 3).map(Number); }
  [k.forms, k.loans, k.creditop].forEach((x, i) => { const el = CR.b[i]; if (!el) return; const q = Math.round(x * 20) / 20; if (el._q === q) return; el._q = q; el.style.color = q >= 1 ? '' : 'rgb(' + CR.de.map(g => Math.round(g + (255 - g) * q)).join(' ') + ')'; });
  p.dice.style.opacity = k.frase.toFixed(2); const pie = p.pies[0].el; pie.style.opacity = k.mano.toFixed(2); pie.style.visibility = k.mano > .01 ? 'inherit' : 'hidden';
  e.mod.anclas(t).forEach((a, i) => { const q = rots[i]; if (!q) return; const g = a.opacidad.toFixed(2) + a.x.toFixed(0) + ',' + a.y.toFixed(0); if (g === q.f) return; q.f = g; q.el.style.visibility = a.opacidad > .01 ? 'inherit' : 'hidden'; q.el.style.opacity = a.opacidad.toFixed(2); q.el.style.transform = `translate(${a.x.toFixed(1)}px, ${a.y.toFixed(1)}px) translateY(-50%)`; });
  if (t >= .9) E.luces = e.mod.luces(t);
}
function sinCreditop(fija) {
  const g = fija ? 'fija' : 'no'; if (CR.f === g && !rots.some(q => q.f)) return; CR.f = g;
  const p = P.creditop; for (const el of CR.b || []) { el._q = 1; el.style.color = ''; } p.dice.style.opacity = ''; const pie = p.pies[0].el; pie.style.opacity = fija ? 1 : 0; pie.style.visibility = fija ? 'inherit' : 'hidden';
  rots.forEach(q => { q.f = ''; q.el.style.visibility = 'hidden'; });
}
window.lucesCreditop = () => { const e = ESCENAS.creditop; return e.mod && e.lista ? e.mod.luces(1) : E.luces || null; };
const PEPPER = ROBOT.luz;
const VISTAS = {
  ancha: {
    robot: { zoom: .88, zoom2: 1.2, des: [.5, 0] },
    redes: { zoom: .76, des: [.3, .2] },
    lejos: { m: 1, az: 2.6, el: .62, zoom: .72, mira: [0, 200, 0], des: [.4, .16], alcance: 2100, brillo: 2, base: .26 },
    abierto: { m: 1, az: 2.6, el: .62, zoom: 1.02, mira: [-100, 80, -140], des: [.4, .08], alcance: 1300, brillo: 2.3, base: .22 },
    cuarto: { m: 0, az: 2.33, el: .6, zoom: 1.5, mira: [110, 90, -265], des: [.06, -.1], alcance: 980, brillo: 1.7, base: .24 },
    gemelo: { m: 0, az: 2.39, el: .6, zoom: 1.6, mira: [110, 90, -265], des: [.06, -.1], alcance: 1500, brillo: 1.1, base: .36 },
    grano: .36 },
  alta: {
    robot: { zoom: .62, zoom2: .68, des: [0, .4] },
    redes: { zoom: .68, des: [0, -.56] },
    lejos: { m: 1, az: 2.6, el: .62, zoom: 1.12, mira: [0, 200, 0], des: [0, .34], alcance: 2100, brillo: 2, base: .26 },
    abierto: { m: 1, az: 2.6, el: .62, zoom: 2.3, mira: [-252, 70, -145], des: [.05, .3], alcance: 1200, brillo: 2.3, base: .22 },
    cuarto: { m: 0, az: 2.33, el: .6, zoom: 2.7, mira: [-30, 70, -235], des: [0, -.24], alcance: 820, brillo: 1.7, base: .24 },
    gemelo: { m: 0, az: 2.39, el: .6, zoom: 2.85, mira: [-30, 70, -235], des: [0, -.24], alcance: 1100, brillo: .9, base: .34 },
    grano: .7 },
};
const PRO = { el: $('#propios'), mod: null, s: 0, rec: 1, f: '', op: -1, lista: false };
const debajo = () => new Promise(si => { const mira = () => { if (!PRO.el.classList.contains('al-no') || PRO.el.getBoundingClientRect().top >= innerHeight) { removeEventListener('scroll', mira); si(); } }; addEventListener('scroll', mira, { passive: true }); mira(); });
const textosApps = {"en":{"frase":"and for myself, I build apps that *track my money,* *show which agent needs me,* and *check my coworkers' code and mine.*","alt":["App that tracks my money","App that shows which agent needs me","App that checks my coworkers' code and mine"],"finanzas":{"que":"Logs what's clear and asks about the rest.","pregunta":"*$28 to Mateo R.* What is this?","opcion":["Shared dinner","Repayment"],"resultado":"Logged under Dining."},"agentes":{"resumen":"12 finished, 1 failed, 1 needs you.","pregunta":"Invoices agent: One screen still reads the old field. Migrate it too?","opcion":["Migrate it","Keep it"],"resultado":"Running. Updating that screen and re-running tests."},"codigo":{"que":"Three AI reviews. One often catches what two miss.","iniciales":["MR","JL","AK"],"hallazgo":["Empty dates crash the save button.","Closing the window loses the draft without warning.","Long names push the confirm button off screen."],"sola":"Only one model caught this","resultado":"Posted 2 comments."}},"es":{"frase":"y para mí hago apps que *llevan mis cuentas,* *me dicen qué agente me necesita* y *revisan mi código y el del equipo.*","alt":["App que lleva mis cuentas","App que me dice qué agente me necesita","App que revisa mi código y el del equipo"],"finanzas":{"que":"Registra lo que entiende y pregunta el resto.","pregunta":"*$48.000 a Mateo R.* ¿Qué fue esto?","opcion":["Cena compartida","Devolución"],"resultado":"Guardado en Comida."},"agentes":{"resumen":"12 terminaron, 1 falló, 1 te necesita.","pregunta":"Agente de facturas: Una pantalla todavía usa el campo viejo. ¿La actualizo también?","opcion":["Sí, actualízala","Déjala así"],"resultado":"En eso estoy. Actualizo esa pantalla y repito las pruebas."},"codigo":{"que":"Tres revisiones con IA. A veces solo una ve el error.","iniciales":["MR","JL","AK"],"hallazgo":["Si la fecha queda vacía, el botón de guardar falla.","Al cerrar la ventana se pierde el borrador sin avisar.","Los nombres largos sacan el botón de confirmar de la pantalla."],"sola":"Solo una lo encontró","resultado":"2 comentarios publicados."}}};
function preparaApps() {
  const mod = PRO.mod = AppsLuces(PRO.el, textosApps[raiz.lang] || textosApps.en, { recursos: rec(''), ruta: rec });
  return mod.prepara().then(() => {
    if (PRO.mod !== mod) return;
    PRO.lista = true; if (!mod.viva) PRO.el.classList.add('al-no'); remide();
  });
}
const armaPropios = veces => carga('apps').then(debajo).then(enMovimiento).then(() => { PRO.el.classList.remove('al-no'); return preparaApps(); }).then(() => { if (PRO.mod.viva) calientaApps(); })
  .catch(e => { PRO.el.classList.add('al-no'); remide(); console.info('sin proyectos:', e.message); if (e.red) espera(tras(veces)).then(() => armaPropios(veces + 1)); });
const enMovimiento = () => new Promise(si => { const mira = () => { if (calma.matches) return; calma.removeEventListener('change', mira); si(); }; calma.addEventListener('change', mira); mira(); });
let yaTibias; const tibias = new Promise(si => { yaTibias = si; });
if (ON('apps') && raiz.classList.contains('gl')) Promise.race([cerca('apps'), tibias]).then(enMovimiento).then(() => hayGL && armaPropios(0));
else PRO.el.classList.add('al-no');
function propios(v) {
  const m = PRO.mod; if (!m || !m.viva) return;
  const op = Math.round((anima() ? sm(8, 8.02, v) : 1) * 50) / 50;
  if (op !== PRO.op) { PRO.op = op; PRO.el.style.opacity = op >= 1 ? '' : op; PRO.el.style.visibility = op ? 'visible' : 'hidden'; }
  if (!op || !PRO.lista) return;
  const t = tramo(8.02, 9, v), f = t.toFixed(4) + E.vw + 'x' + E.vh; if (f === PRO.f) return; PRO.f = f; m.pinta(t);
  const luz = $('.al-lamp', PRO.el), px = devicePixelRatio || 1, o = 1 - sm(.9, .995, t); if (!luz) return;
  if (o < 1) luz.style.opacity = o.toFixed(2);
  luz.style.transform = luz.style.transform.replace(/-?[\d.]+/g, n => +(Math.round(n * px) / px).toFixed(3));
}
const FIN = { el: $('#cierre'), s: 1e9, rec: 1, f: '', ty: '' }, ARMA = .46;
function cierre(v) {
  E.fin = false; const m = SIM.mod, dentro = anima() && m && SIM.lista && ON('cierre') && E.ys > FIN.s - E.vh;
  const ty = dentro ? Math.round(E.ys < FIN.s ? FIN.s - E.ys : E.ys > FIN.s + FIN.rec ? FIN.s + FIN.rec - E.ys : 0) : 0, tr = ty ? `translateY(${ty}px)` : '';
  if (tr !== FIN.ty) { FIN.ty = tr; lienzo.style.transform = tr; }
  if (!dentro) { FIN.f = ''; return; }
  E.fin = true; const antes = .6 * E.vh, k = lim((E.ys - FIN.s + antes) / (FIN.rec + antes)), t = ARMA * (1 - sm(.08, .84, k)), f = t.toFixed(4) + E.vw + 'x' + E.vh;
  toma('cierre', 'simbolo'); muestra(sm(0, .14, k));
  if (f === FIN.f) return; FIN.f = f; m.pinta({ t });
}
let l = null, F = null;
let hayGL = raiz.classList.contains('gl');
function desanima() {
  for (const p of piezas) { p.op = p.sube = p.od = null; for (const q of p.pies) q.o = null;
    for (const el of [p.pega, p.dice, ...p.pies.map(q => q.el)]) for (const k of ['opacity', 'visibility', 'transform', 'fontSize']) el.style[k] = ''; }
  for (const el of [...(GRIS.el || []), ...(CR.b || [])]) { el._q = null; el.style.color = ''; }
}
function sin3D() { hayGL = false; armaN++; window.ESCENAS_ARMANDO = false; raiz.classList.remove('gl', 'anima'); PRO.el.classList.add('al-no'); desanima(); try { localStorage.setItem('abel-sin-3d', '1'); } catch (e) {} calla(); remide(); }
{ const cola = [], canal = window.MessageChannel && new MessageChannel(); if (canal) canal.port1.onmessage = () => cola.shift()();
  window.ESCENAS_TIC = (f, ms) => { if (!canal || !document.hidden) return setTimeout(f, ms); cola.push(f); canal.port2.postMessage(0); }; }
const alPintar = f => { let va = false; const ya = () => { if (va) return; va = true; setTimeout(f, 0); }; if (document.hidden) return ya(); document.addEventListener('visibilitychange', ya, { once: true });
  const dos = g => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(g, 0))), P = window.PerformanceObserver; if (!P || !window.requestIdleCallback || !(P.supportedEntryTypes || []).includes('paint')) return dos(ya);
  const o = new P(() => { if (performance.getEntriesByName('first-contentful-paint').length) { o.disconnect(); ya(); } }); o.observe({ type: 'paint', buffered: true }); setTimeout(() => dos(ya), 3000); };
const LADO = 8, N = 9 * LADO + 1;
const bezier = (a, b, c, d) => Array.from({ length: N }, (_, i) => { const t = i / (N - 1), u = 1 - t; return [u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0], u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1]]; });
const caja = q => { const o = []; for (let i = 0; i < 9; i++) for (let j = 0; j < LADO; j++) o.push(entre(q[i], q[i + 1], j / LADO)); o.push(q[9]); return o; };
const marco = (a, b, c, d) => caja([a, b, c, d, a, a, b, c, d, a]);
function mide() {
  const ancho = raiz.clientWidth, alto = escena.clientHeight || innerHeight;
  if (ancho !== E.vw || alto !== E.vh) E.uno = false;
  E.medir = false; E.vw = ancho; E.vh = alto;
  const vw = E.vw, vh = E.vh, ancha = vw / vh > 1.15; E.corta = vw < vh ? lim((760 - vh) / 120) : 0; INI.firma = '';
  if (anima()) for (const p of piezas) { p.dice.style.fontSize = ''; const X = parseFloat(getComputedStyle(p.pega).top) || 0, base = parseFloat(getComputedStyle(p.dice).fontSize); for (let k = .92; X + p.pega.offsetHeight > vh - 12 && k > .5; k -= .08) p.dice.style.fontSize = (base * k).toFixed(1) + 'px'; }
  for (const p of piezas) { const r = pag(p.el); p.top = r.y; p.h = r.h; p.X = parseFloat(getComputedStyle(p.pega).top) || 0; p.alto = p.pega.offsetHeight; p.s = Math.max(0, p.top - p.X); p.e = p.top + p.h - p.X - p.alto; }
  { const r = pag(PRO.el), fija = $('.al-fija', PRO.el); PRO.s = r.y; PRO.rec = Math.max(1, r.h - (fija && PRO.mod && PRO.mod.viva ? fija.offsetHeight : E.vh)); PRO.f = '';
    if (PRO.mod && PRO.mod.viva && PRO.lista) PRO.mod.mide((anima() && window.lucesCreditop()) || undefined);
  }
  { const r = pag(FIN.el); FIN.s = r.y; FIN.rec = Math.max(1, r.h - E.vh); FIN.f = 'x'; }
  { const propias = { portada: 0, apps: PRO.s, cierre: anima() ? FIN.s : null }, tr = PARTES.filter(q => q.c != null && !q.vacia).map(q => ({ n: q.n, c: q.c, pausa: !!q.pausa, sigue: q.pausa && ON(q.n) && q.sigue != null ? q.sigue : q.c, s: P[q.n] ? P[q.n].s : propias[q.n] })).filter(t => t.s != null && t.s < 1e8);
    tr.forEach((t, i) => { t.len = Math.max(1, t.n === 'apps' ? PRO.rec : t.n === 'cierre' ? FIN.rec : i < tr.length - 1 ? tr[i + 1].s - t.s : E.vh);
      const ant = tr[i - 1], sig = tr[i + 1]; t.de = ant && ant.pausa ? ant.sigue : t.c; t.a = t.pausa ? t.c : sig ? sig.c : t.c + 1; });
    E.tramos = tr; PAS.it = tr.findIndex(t => t.n === 'robot'); SAM.i = tr.findIndex(t => t.n === 'samsam'); }
  { const p = P.robot, cs = getComputedStyle(p.el), svh = p.h / ((parseFloat(cs.getPropertyValue('--hm')) || parseFloat(cs.getPropertyValue('--h')) || 100) + (parseFloat(cs.getPropertyValue('--cola')) || 0)), L = E.tramos[PAS.it].len;
    PAS.px = anima() ? Math.min(L * .8, (+p.el.dataset.pas || 0) * svh) : 0; PAS.xa = (PAS.v - p.w) * (L - PAS.px) / L; PAS.xb = PAS.xa + PAS.px / L; PAS.vf = 'x'; }
  l && l.mide();
  const enP = (x, y) => [x * vw, y * vh];
  const mv = vw < vh, R = INI.mod && anima() ? INI.mod.lienzo(.85) : mv ? { x: .11 * vw, y: .525 * vh, ancho: .777 * vw, alto: .135 * vh } : { x: .415 * vw, y: .183 * vh, ancho: .503 * vw, alto: .302 * vh };
  const ue = Math.min(R.ancho / 420, R.alto / 158), ex = R.x + (R.ancho - 420 * ue) / 2, ey = R.y + (R.alto - 158 * ue) / 2, dentro = [ex + 24 * ue, ey + 17 * ue, ex + 396 * ue, ey + 141 * ue];
  const cm = ancha ? [.4 * vw, .05 * vh, .985 * vw, .97 * vh] : [.02 * vw, .24 * vh, .98 * vw, .985 * vh], BOG = MAPA.bogota;
  let Wm = Math.min((dentro[2] - dentro[0]) / (CARACAS[0] - BOG[0]), (dentro[3] - dentro[1]) / (BOG[1] - CARACAS[1]), cm[2] - cm[0], (cm[3] - cm[1]) / MAPA.alto), mx0 = 0, my0 = 0;
  for (; ; Wm *= .97) { const x0 = Math.max(cm[0], dentro[0] - BOG[0] * Wm), x1 = Math.min(cm[2] - Wm, dentro[2] - CARACAS[0] * Wm), y0 = Math.max(cm[1], dentro[1] - CARACAS[1] * Wm), y1 = Math.min(cm[3] - MAPA.alto * Wm, dentro[3] - BOG[1] * Wm);
    if ((x0 <= x1 && y0 <= y1) || Wm < 60) { mx0 = (x0 + x1) / 2; my0 = (y0 + y1) / 2; break; } }
  const aM = p => [mx0 + p[0] * Wm, my0 + p[1] * Wm], linea = q => 'M' + q.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');
  const ven = [...MAPA.venezuela.slice().reverse(), ...MAPA.frontera.slice(1)].map(aM), col = MAPA.colombia.slice().reverse().slice(1).map(aM), ruta = [...ven, ...col], largo = [0];
  for (let i = 1; i < ruta.length; i++) largo.push(largo[i - 1] + Math.hypot(ruta[i][0] - ruta[i - 1][0], ruta[i][1] - ruta[i - 1][1]));
  const mapa = { ruta, largo, v: largo[ven.length - 1], t: largo[ruta.length - 1], punta: ancha ? 64 : 36, ancho: Wm, x: mx0, y: my0 };
  const cV = aM(CARACAS), cB = aM(BOG), cdx = cV[0] - cB[0], cdy = cB[1] - cV[1], c1 = [cV[0] - .64 * cdx, cV[1] - .07 * cdy], c2 = [cB[0] + .41 * cdx, cB[1] + .03 * cdy];
  const cpts = Array.from({ length: 65 }, (_, i) => { const t = i / 64, u = 1 - t; return [u * u * u * cV[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * cB[0], u * u * u * cV[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * cB[1]]; }), clar = [0];
  for (let i = 1; i < cpts.length; i++) clar.push(clar[i - 1] + Math.hypot(cpts[i][0] - cpts[i - 1][0], cpts[i][1] - cpts[i - 1][1]));
  const cv = { V: cV, B: cB, pts: cpts, largo: clar, t: clar[64], u: ue }, ini = { pc: mv ? enP(.5, .6) : enP(.667, .44) };
  {
    const g = lim(ue, .8, 1.6), f1 = x => x.toFixed(1), rombo = (el, p) => { const a = 8 * g; el.setAttribute('x', f1(-a)); el.setAttribute('y', f1(-a)); el.setAttribute('width', f1(2 * a)); el.setAttribute('height', f1(2 * a)); el.setAttribute('rx', f1(2 * g)); el.setAttribute('transform', `translate(${f1(p[0])} ${f1(p[1])}) rotate(45)`); el.style.strokeWidth = f1(2.2 * g); };
    TI.svg.setAttribute('viewBox', `0 0 ${vw} ${vh}`); TI.mt.setAttribute('d', linea(ruta)); TI.mp.setAttribute('d', linea(ruta)); TI.mh.setAttribute('d', linea(ruta));
    TI.ct.setAttribute('d', `M${f1(cV[0])} ${f1(cV[1])}C${f1(c1[0])} ${f1(c1[1])} ${f1(c2[0])} ${f1(c2[1])} ${f1(cB[0])} ${f1(cB[1])}`); TI.ct.style.strokeWidth = f1(3 * g);
    const [b, m1, m2] = [$('path', TI.cm), $('.m1', TI.cm), $('.m2', TI.cm)]; b.setAttribute('d', `M${f1(cB[0])} ${f1(cB[1])}L${f1(c2[0])} ${f1(c2[1])}M${f1(cV[0])} ${f1(cV[1])}L${f1(c1[0])} ${f1(c1[1])}`);
    [[m1, c2], [m2, c1]].forEach(([el, p]) => { el.setAttribute('cx', f1(p[0])); el.setAttribute('cy', f1(p[1])); el.setAttribute('r', f1(4.2 * g)); }); TI.cm.style.strokeWidth = f1(1.6 * g);
    rombo(TI.r1, cV); rombo(TI.r2, cB); $('.h', TI.cp).setAttribute('r', f1(30 * g)); $('.n', TI.cp).setAttribute('r', f1(6 * g)); INI.f = ''; }
  const cc = ancha ? enP(.21, .7) : enP(.5, .46), u = (ancha ? .12 : .28) * vw, az = 2.6, el = .62, iso = (x, y, z) => [cc[0] + (x * Math.cos(az) + z * Math.sin(az)) * u, cc[1] - (y * Math.cos(el) - (z * Math.cos(az) - x * Math.sin(az)) * Math.sin(el)) * u];
  const mh = ancha ? .39 * vh : Math.min(.24 * vh, .46 * vw), mw = mh / .798, mx = (ancha ? .3 : .5) * vw - mw / 2, my = (ancha ? .56 : .6) * vh - mh / 2, g = mh * .14;
  const sx = (ancha ? .75 : .5) * vw, sy = (ancha ? .985 : .62) * vh, sa = (ancha ? .2 : .34) * vw;
  const r0 = iso(-2.3, .4, 0), r1 = iso(2.3, .4, 0), rb = ancha ? enP(.92, .62) : enP(.92, .66);
  F = { ancha, cv, ini, mapa, tienda: luzTienda(vw, vh, ancha), piso3: luzPiso(vw, vh, ancha), recta: Array.from({ length: N }, (_, i) => entre(r0, r1, i / (N - 1))), caja: caja([iso(-1, 0, -.7), iso(1, 0, -.7), iso(1, 0, .7), iso(-1, 0, .7), iso(-1, 0, -.7), iso(-1, .8, -.7), iso(1, .8, -.7), iso(1, .8, .7), iso(-1, .8, .7), iso(-1, .8, -.7)]),
    marco: marco([mx - g, my - g], [mx + mw + g, my - g], [mx + mw + g, my + mh + g], [mx - g, my + mh + g]), suelo: marco([sx - sa, sy - 2], [sx + sa, sy - 2], [sx + sa * .86, sy + 2], [sx - sa * .86, sy + 2]), enSuelo: [sx, sy], marca: { x: mx, y: my, w: mw, h: mh } };
  E.mk = 'x';
  trazo.setAttribute('viewBox', `0 0 ${vw} ${vh}`);
  E.firma = '';
}
const aN = p => [p[0] / E.vw * 2 - 1, 1 - p[1] / E.vh * 2], aPx = n => [(n[0] + 1) / 2 * E.vw, (1 - n[1]) / 2 * E.vh];
const camara = w => { const V = VISTAS[F.ancha ? 'ancha' : 'alta']; return entre2(V.lejos, V.abierto, sm(W1, 4.92, w)); };
const entre2 = (a, b, k) => { if (!k) return { ...a }; const o = { m: a.m }; for (const c in a) if (c !== 'm') o[c] = entre(a[c], b[c], k); return o; };
function dibuja(w) {
  const V = VISTAS[F.ancha ? 'ancha' : 'alta'], col = camara(w);
  const rob = w > 3.5 && w < W1 && anima() && l && ROBOT.mod ? camRobot(tRobot(w)) : null;
  const red = w > 4.86 && w < W2 && anima() && l && REDES.mod ? camRedes(tRedes(w)) : null;
  const v = E.v; let L = v < 2 ? E.L0 : F.piso3;
  if (v > 2.7) { const g = ESCENAS.gpu; L = entre(L, g.mod && g.lista && !g.cayo ? luzGpu(g, g.t(v)) : F.tienda, sm(2.72, 2.84, v)); }
  if (rob) L = aPx(l.pantalla(rob, rob.foco));
  else if (l && w >= 3.8) L = aPx(l.pantalla(col, PEPPER));
  const tr = red ? tRedes(w) : 0, franja = lim((tr - .35) / .4);
  const pas = E.pas, cambia = pas < 0 ? (w >= 5.03 ? 1 : 0) : pas >= pasB() ? 1 : 0;
  if (red && pas > pasB() && pas < 1) { const k = (pas - pasB()) / (1 - pasB()); red.zoom *= 1 - .22 * (1 - k) * (1 - k); }
  if (w > 4.8) {
    if (red) { const reposo = F.ancha ? [E.vw * .62, E.vh * .36] : [E.vw * .5, E.vh * .56], k = sm(.3, .37, tr) * (1 - sm(.73, .8, tr)); L = entre(entre(L, reposo, sm(4.9, 5.2, w)), F.ancha ? [E.vw * lim(franja, .04, .96), E.vh * .45] : [E.vw * .5, E.vh * lim(franja, .06, .94)], k); }
  }
  if (w >= W2) L = entre(F.ancha ? [E.vw * .62, E.vh * .36] : [E.vw * .5, E.vh * .56], F.ancha ? [E.vw * .66, E.vh * .5] : [E.vw * .5, E.vh * .62], sm(W2, 5.88, w));
  return { L, col, cambia, V, rob, red };
}
function cuartos(w, S, L) {
  if (!anima() || E.esc || E.ini || E.fin) return;
  if (!l) { calla(); return; }
  const { col, cambia, V } = S, n = aN(L), nx = lim(n[0], -.92, .92), ny = lim(n[1], -.92, .92), lista = [];
  const sinRobot = !ROBOT.mod && E.armado;
  if (E.resLab) { calla(); return; }
  if (pasillo(w, S, nx, ny)) return;
  if (S.rob) {
    if (E.v >= HR.velo[0] && ROBOT.lista) { toma('robot'); muestra(1); robot(tRobot(w), S.rob); } else calla();
    return;
  }
  const paso = E.pas < 0 && w > 4.8 && w < 5.3 ? (cambia ? sm(5.03, 5.16, w) : 1 - sm(4.9, 5.03, w)) : 1;
  if (S.red && cambia) { toma('redes'); muestra(paso); redes(tRedes(w), S.red); return; }
  if (w >= (sinRobot ? 3.8 : W1) && !cambia) {
    const abre = sm(W1, 4.92, w), o = { ...col };
    if (sinRobot) o.cuerpo = sm(3.8, 4, w);
    o.separa = 640 * Math.pow(abre, 1.2); o.velo = 1 - sm(.25, .85, abre); o.luz = l.suelo(o, nx, ny, PEPPER[1]);
    lista.push(o);
  }
  if (w >= W2 && w < 5.88 && REDES.mod) {
    const o = camRedes(1), echa = sm(W2, 5.88, w), fuera = 1 - sm(W2, 5.87, w), fc = aN(F.ancha ? [E.vw * .66, E.vh * .5] : [E.vw * .5, E.vh * .62]);
    o.el = mix(o.el, 1.5, echa); o.az = mix(o.az, Math.PI, echa); o.zoom *= mix(1, .3, echa); o.des = entre(o.des, fc, echa); o.base *= fuera; o.alcance *= mix(1, 1.6, echa) * fuera; o.cuerpo = fuera;
    lista.push(o);
  }
  if (!lista.length || E.fijo) { calla(); return; }
  toma('lab'); muestra(paso);
  const f = w.toFixed(4) + nx.toFixed(3) + ny.toFixed(3) + E.res;
  if (f === E.firma) return;
  E.firma = f; l.pinta(lista);
}
const REPOSO = 180;
function afina() { if (!E.raf && !document.hidden) { window.ESCENAS_NITIDO = GL.antialias ? 1 : FINO; olvidan(); pide(); } }
function cuadro(ahora) {
  E.raf = 0; clearTimeout(E.afina);
  if (E.t && anima()) mideCuadro(ahora - E.t);
  const paso = E.t ? ahora - E.t : 16, dt = Math.min(100, paso), quieto = calma.matches || paso > 250; E.t = ahora;
  E.anterior = E.y;
  const y = E.y = scrollY;
  const ancho = E.vw, alto = E.vh; if (E.medir) mide();
  const salto = Math.abs(y - E.anterior) > 3 * E.vh, antes = E.ys;
  if (!E.uno || salto) { E.uno = true; E.ys = y; }
  E.ys = quieto || Math.abs(y - E.ys) < .4 ? y : E.ys + (y - E.ys) * (1 - Math.exp(-dt / 95));
  let sigue = E.ys !== y;
  if (window.ESCENAS_NITIDO >= 1 && (ancho !== E.vw || alto !== E.vh || antes !== E.ys || sueltos.some(o => o.meta !== o.v))) enMarcha();
  for (const o of sueltos) { const d = o.meta - o.v; if (!d) continue; if (quieto || Math.abs(d) < o.eps) o.v = o.meta; else { o.v += d * (1 - Math.exp(-dt / o.tau)); sigue = true; } }
  const n = piezas.length, TR = E.tramos; let i = 0; while (i < TR.length - 1 && E.ys >= TR[i + 1].s) i++;
  const tm = TR[i]; let xi = lim((E.ys - tm.s) / tm.len); E.pas = PAS.px > 0 ? (i > PAS.it ? 1 : 0) : -1;
  if (tm.n === 'robot' && PAS.px > 0) { const { xa, xb } = PAS, d = PAS.v - tm.c; E.pas = lim((xi - xa) / (xb - xa)); xi = xi < xa ? xi / xa * d : xi < xb ? d : d + (xi - xb) / (1 - xb) * (1 - d); }
  const v = tm.de + xi * (tm.a - tm.de); E.sam = SAM.i < 0 ? -1 : i < SAM.i ? 0 : i > SAM.i ? 1 : xi;
  if (anima()) piezas.forEach((p, j) => {
    const sale = sm(p.sale[0], p.sale[1], v), op = Math.round((p.pausa ? sm(.05, .16, E.sam) * (1 - sm(.86, .96, E.sam)) : sm(p.entraM != null && F && !F.ancha ? p.entraM : p.entra, (p.entraM != null && F && !F.ancha ? p.entraM : p.entra) + .15, v) * (1 - sale)) * 50) / 50, sube = p.el.dataset.quieto != null ? 0 : Math.round(sale * .16 * E.vh);
    if (p.dsale) { const k = sm(p.dsale[0], p.dsale[1], v), o = Math.round((1 - k) * 50) / 50; if (o !== p.od) { p.od = o; p.dice.style.opacity = o; p.dice.style.transform = k ? `translateY(${-Math.round(k * .12 * E.vh)}px)` : ''; } }
    if (op !== p.op || sube !== p.sube) { p.op = op; p.sube = sube; p.pega.style.opacity = op; p.pega.style.transform = sube ? `translateY(${-sube}px)` : ''; p.pega.style.visibility = op ? 'visible' : 'hidden'; }
    for (const q of p.pies) { const o = Math.round(sm(q.de, q.de + .14, v) * (1 - sm(q.a - .1, q.a, v)) * 50) / 50; if (o !== q.o) { q.o = o; q.el.style.opacity = o; q.el.style.visibility = o ? 'inherit' : 'hidden'; } }
  });
  const w = v <= 2 ? v : v < 4.9 ? 2 : v - 1; E.v = v;
  E.L0 = comienzo(v);
  { const o = anima() ? (Math.round((SIM.mod ? 1 - sm(-1.95, -1.72, v) : 1 - sm(-1.5, -1.2, v)) * 50) / 50).toString() : ''; if (o !== E.oport) { E.oport = o; H1.style.opacity = o === '1' ? '' : o; } }
  const S = dibuja(w);
  let L = S.L; const rec = mix(1, .46, sm(3.94, 4.02, w) * (1 - sm(4.84, 5.02, w))) * mix(1, 1.25, sm(6, 6.2, w) * (1 - sm(6.8, 6.95, w)));
  E.esc = escenas(v); propios(v); cierre(v);
  E.velo = v < HR.velo[0] ? (VEN ? 0 : sm(4.86, 4.96, v)) : 1 - sm(HR.velo[0], HR.velo[1], v);
  if (!VEN) { const o = sm(4.3, 4.42, v) * (1 - sm(4.7, 4.82, v)); logoOasis(null, 1, o); }
  if (M.on.v > 0) L = [mix(L[0], M.x.v, M.on.v), mix(L[1], M.y.v, M.on.v)];
  E.lx = L[0]; E.ly = L[1]; E.w = w;
  const px = n => +(Math.round(n * devicePixelRatio) / devicePixelRatio).toFixed(3), tr = `translate(${px(L[0])}px, ${px(L[1])}px)` + (rec !== 1 ? ` scale(${rec.toFixed(3)})` : '');
  if (tr !== E.luz && !(calma.matches && !l && v >= 2 && w < W2)) lamp.style.transform = E.luz = tr;
  { const o = anima() ? (sm(-1.3, -1.02, v) * (1 - sm(8.03, 8.11, v)) * (1 - sm(1.89, 1.96, v) * (1 - sm(2.02, 2.16, v))) * (TAR ? 1 - sm(2.7, 2.74, v) * (1 - sm(2.98, 3.06, v)) : 1) * (1 - sm(3.9, 3.98, v) * (1 - sm(5.02, 5.14, v))) * (SAM.on ? 1 - sm(0, .06, E.sam) * (1 - sm(.94, 1, E.sam)) : 1)).toFixed(2) : '1'; if (o !== E.lop) { E.lop = o; lamp.style.opacity = o === '1.00' || o === '1' ? '' : o; } }
  cuartos(w, S, L); resplandor(anima() ? E.velo : 0);
  if (salto) { clearTimeout(llegaT); raiz.classList.remove('llega'); }
  if (sigue) pide(); else { E.t = 0; if ((window.ESCENAS_BAJA || !GL.antialias) && !(window.ESCENAS_NITIDO >= 1)) E.afina = setTimeout(afina, REPOSO); }
}
const pide = () => { if (!E.raf) E.raf = requestAnimationFrame(cuadro); };
const remide = () => { E.medir = true; pide(); };
window.cambiaIdioma = recarga => {
  GRIS.el = CR.b = null;
  if (PRO.mod) preparaApps().catch(recarga);
  E.y = scrollY; mide(); E.uno = false; pide();
};
addEventListener('scroll', () => { E.rodo = performance.now(); M.on.meta = 0; pide(); }, { passive: true });
let densidad = devicePixelRatio;
addEventListener('resize', () => { if (raiz.clientWidth === E.vw && (escena.clientHeight || innerHeight) === E.vh && devicePixelRatio === densidad) return; densidad = devicePixelRatio; remide(); });
calma.addEventListener('change', () => { raiz.classList.toggle('anima', !calma.matches && hayGL); if (!anima()) desanima(); remide(); });
addEventListener('beforeprint', () => { for (const i of $$('img.quieto, .quieto img, .simq')) { const q = i.closest('.quieto') || i, mira = () => q.classList.toggle('falta', !i.naturalWidth); i.loading = 'eager'; i.addEventListener('load', mira, { once: true }); mira(); } });
new ResizeObserver(remide).observe(document.body);
document.fonts && document.fonts.ready.then(remide);
addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse' || !l || !(E.w > W1 && E.w < 4.87) || performance.now() - E.rodo < 350) return;
  if (!M.on.meta && !M.on.v) { M.x.v = E.lx; M.y.v = E.ly; }
  M.on.meta = 1; M.x.meta = e.clientX; M.y.meta = e.clientY; pide();
});
document.addEventListener('pointerleave', () => { M.on.meta = 0; pide(); });
function mideCuadro(paso) {
  if (window.ESCENAS_ARMANDO || window.ESCENAS_NITIDO >= 1 || paso <= (l && l.calidad < 1 ? 110 : 45) || paso > 400) { E.lentos = 0; return; }
  if (++E.lentos < 10) return; E.lentos = 0;
  if (l && l.calidad === 1) { l.calidad = .68; window.ESCENAS_BAJA = true; E.firma = ''; } else if (!E.fijo) { E.fijo = true; E.firma = ''; }
}
const FIJAS = [
  ['andes', () => ESCENAS.edificio.lista, () => ['edificio.webp']], ['tienda', () => ESCENAS.gpu.lista, () => ['gpu.webp']], ['robot', () => ROBOT.lista, () => ['robot-real.webp']],
  ['tesis', () => !!l, () => [F && F.ancha ? 'colivri.webp' : 'colivri-celular.webp']], ['tesis', () => REDES.lista, () => [E.vw < E.vh ? 'redes-vertical.webp' : 'redes-barrido.webp']], ['samsam', () => ESCENAS.samsam.lista, () => ['samsam.webp']],
  ['creditop', () => ESCENAS.creditop.lista, () => ['creditop-telefono.webp', 'creditop-capas.webp', 'creditop-componentes.webp']],
];
const fijas = {}, traeFija = f => fijas[f] || (fijas[f] = new Promise(si => { const im = new Image(); im.onload = im.onerror = si; im.src = rec(f); }));
function respalda() { if (RUTAS) for (const [parte, lista, fotos] of FIJAS) if (ON(parte)) cerca(parte, 3).then(() => { if (!lista()) fotos().forEach(traeFija); }); }
let adelantado = false;
function adelanta() { if (adelantado || !RUTAS || (navigator.connection && navigator.connection.saveData)) return; adelantado = true;
  const foto = {}, de = p => FIJAS.filter(f => f[0] === p).flatMap(([, lista, fotos]) => fotos().map(f => (foto[f] = lista, f))), luego = [];
  const L = [...de('andes'), 'edificio3d', ...de('tienda'), 'gpu3d', ...de('robot'), 'm-colivri', 'm-nuestro', 'robot3d', 'm-real', ...de('tesis'), 'lab3d', 'm-redes', 'redes3d', ...de('samsam'), 'samsam3d', ...de('creditop'), 'creditop3d', 'apps'];
  const uno = () => { const n = E.rodo && luego.length ? luego.shift() : L.shift();
    if (!n) { if (luego.length) addEventListener('scroll', () => libre(uno), { once: true, passive: true }); return; }
    if (foto[n] && (foto[n]() || !E.rodo)) { if (!foto[n]()) luego.push(n); return uno(); }
    (foto[n] ? traeFija(n) : carga(n).catch(() => espera(2000))).then(() => libre(uno)); }; for (let i = 0; i < 4; i++) libre(uno); }
const QUIETA = 450, quieta = () => new Promise(si => { const mira = () => { const falta = QUIETA - (performance.now() - Math.max(E.rodo, 0)); falta <= 0 ? si() : setTimeout(mira, falta + 20); }; mira(); });
const turnoDe = (n, deja) => navigator.connection && navigator.connection.saveData ? cerca(n, 2, deja) : Promise.race([cerca(n, 3, deja), quieta()]);
const libre = f => window.requestIdleCallback ? requestIdleCallback(f, { timeout: 1200 }) : ESCENAS_TIC(f, 80);
const limpio = (c, f) => { const b = c.style.background; c.style.background = ''; try { return f(); } finally { c.style.background = b; } };
const aLaVista = () => document.hidden ? new Promise(si => document.addEventListener('visibilitychange', si, { once: true })) : Promise.resolve();
const sinMover = () => !document.hidden && !E.raf && performance.now() - Math.max(E.rodo, 0) >= QUIETA;
const cuadros = n => new Promise(si => { const f = () => n-- > 0 ? requestAnimationFrame(f) : si(); f(); });
const acaba = async () => { const g = MESA.g, vez = armaN; if (!g || g.isContextLost()) return; const q = g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE, 0); g.flush();
  for (let n = 0; n < 240; n++) { await cuadros(1); if (vez !== armaN || g.isContextLost() || g.getSyncParameter(q, g.SYNC_STATUS) === g.SIGNALED) break; } g.deleteSync(q); };
const DEMORA = 2500; let apagado = false, escondida = 0; document.addEventListener('visibilitychange', () => { escondida++; });
async function prueba(f) {
  const t0 = performance.now(), veces = escondida, vez = armaN; window.ESCENAS_ARMANDO = true;
  try { await f(); await acaba(); if (performance.now() - t0 > DEMORA && veces === escondida) throw new Error('un ensayo tardó ' + Math.round(performance.now() - t0) + ' ms'); }
  catch (e) { if (vez === armaN && !(MESA.g && MESA.g.isContextLost())) { apagado = true; console.info('sin calentar:', e.message); } }
  if (E.en) { olvidan(); pide(); await cuadros(2); }
  window.ESCENAS_ARMANDO = !E.armado;
}
const sinTarjeta = () => { const g = MESA.g, x = g && g.getExtension('WEBGL_debug_renderer_info'); return !!g && /swiftshader|llvmpipe|softpipe|software|basic render/i.test(g.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : g.RENDERER)); };
function ensaya(quien, f) {
  const g = MESA.g, habia = E.en, fondo = lienzo.style.background; if (!g || g.isContextLost() || !F) return;
  try { turno(MESA, quien); f(); }
  finally {
    lienzo.style.background = fondo; turno(MESA, ''); g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT); olvidan();
    if (habia) { E.en = '·'; cancelAnimationFrame(E.raf); E.t = 0; cuadro(performance.now()); }
  }
}
const deEscena = (k, ts, mas) => ts.map(t => () => { const e = ESCENAS[k], m = e.usa ? ESCENAS[e.usa] : e; if (m.mod && m.lista && !m.cayo) ensaya(e.usa || k, () => m.mod.pinta({ t, ...(typeof e.mas === 'function' ? e.mas(m, t) : e.mas), ...mas })); });
const delSimbolo = ts => ts.map(t => () => SIM.lista && INI.lista && ensaya('simbolo', () => SIM.mod.pinta({ t, fuerza: true })));
const deCanaima = ts => ts.map(t => () => INI.lista && ensaya('canaima', () => INI.mod.pinta({ t })));
const delRobot = ts => ts.map(t => () => l && ROBOT.lista && ensaya('robot', () => { const c = camRobot(t); ROBOT.mod.pinta({ t, camara: sinDes(c), luz: c.luz }); }));
const deRedes = ts => ts.map(t => () => l && REDES.lista && ensaya('redes', () => { const c = camRedes(t); REDES.mod.pinta({ t, camara: sinDes(c), luz: c.luz }); }));
const delLab = () => l && ensaya('lab', () => { const o = { ...camara(4.8), separa: 300, velo: .5 }; o.luz = l.suelo(o, 0, 0, PEPPER[1]); l.pinta([o]); });
const delMapa = hs => hs.map(h => async () => { if (!F || !ON('mapa') || (E.v > .55 && E.v < 1.95)) return; trazos(h, '.004'); await cuadros(2); INI.f = ''; trazos(E.v); });
const PRUEBAS = [
  { h: [-2, -1, 0], y: [...delSimbolo([.2]), ...deCanaima([0, .25, .45, .72, .9]), ...delSimbolo([.5, .85])] },
  { h: [.7, 1.6], y: delMapa([.72, .82, 1.3, 1.6, 1.72]) },
  { h: [2.4, 4.3, 5.9], y: [...deEscena('edificio', [.5]), ...deEscena('tarjeta', [.5]), ...deEscena('ventanas', [.04, .35, .75]), ...deEscena('edificio', [.5], { tramo: 'pasillo' })] },
  { h: [3.5], y: deEscena('gpu', [.02, .07, .2, .6]) },
  { h: [5.3, 6.4], y: [...delRobot([.1, .5, .9]), delLab, ...deRedes([.1, .55, .9])] },
  { h: [6.8], y: deEscena('samsam', [.2, .5, .9]) },
  { h: [7.4], y: deEscena('creditop', [.3, .7, .95]) },
];
async function calienta(vez, falta) {
  if (apagado || sinTarjeta()) return;
  E.tibio &= 2;
  const L = PRUEBAS.flatMap(g => g.y.map(y => ({ h: g.h, y })));
  while (L.length) {
    await aLaVista(); await quieta(); await new Promise(libre); if (vez !== armaN || !anima()) return;
    if (!sinMover()) { await cuadros(1); continue; }
    const o = L.reduce((a, b) => falta(b) < falta(a) ? b : a); L.splice(L.indexOf(o), 1);
    await prueba(o.y); if (apagado || vez !== armaN) return;
  }
  E.tibio |= 1; if (!(navigator.connection && navigator.connection.saveData)) yaTibias();
}
async function calientaApps() {
  if (apagado || sinTarjeta()) return;
  const L = [.03, .1, .17, .24, .31, .4, .5, .6, .7, .8, .9, .985];
  while (L.length && !(PRO.op > 0)) { await aLaVista(); await quieta(); await new Promise(libre); if (!sinMover()) { await cuadros(1); continue; } if (PRO.op > 0) break;
    await prueba(() => { PRO.mod.pinta(L.shift()); PRO.f = ''; return createImageBitmap($('canvas', PRO.el), 0, 0, 1, 1).then(b => b.close(), () => {}); }); if (apagado) return; }
  E.tibio |= 2;
}
const bytes = t => { if (Uint8Array.fromBase64) return Uint8Array.fromBase64(t); const x = atob(t), b = new Uint8Array(x.length); for (let i = 0; i < b.length; i++) b[i] = x.charCodeAt(i); return b; };
let armaN = 0;
function arma() {
  window.ESCENAS_ARMANDO = true; setTimeout(() => { window.ESCENAS_ARMANDO = false; }, 20000);
  const D = E.D = E.D || {}, lee = id => (window.DATOS && DATOS[id]) || JSON.parse($('#' + id).textContent), avisa = e => { console.info('sin dibujo:', e.message); return !e.red; }, seguro = f => () => { try { return Promise.resolve(f()).then(() => true, avisa); } catch (e) { return Promise.resolve(avisa(e)); } };
  const con = (quien, f) => { turno(MESA, quien); return limpio(lienzo, f); };
  respalda();
  const vez = ++armaN, mio = f => x => { if (vez === armaN) return f(x); };
  const trae = (n, f) => carga(n).then(mio(f));
  const crea = k => () => { const e = ESCENAS[k]; e.cayo = false; e.mod = ON(e.parte) ? con(k, e.crea) : null; juntas.push(va.then(prep(k))); };
  const fin = () => { ROBOT.firma = REDES.firma = E.firma = ''; for (const k in ESCENAS) ESCENAS[k].firma = ''; remide(); };
  const prep = k => mio(() => { const e = ESCENAS[k]; return e.mod ? Promise.resolve(e.mod.prepara()).then(mio(ok => { e.lista = ok !== false; fin(); }), mio(() => { e.cayo = true; fin(); })) : null; });
  const une = () => { if (SIM.mod && INI.mod) SIM.mod.une(INI.mod); };
  const juntas = [], va = Promise.resolve();
  const pasos = [
    () => { MESA.g = conAviso(creaLienzo()); if (!MESA.g) sin3D(); },
    () => trae('simbolo3d', () => { if (ON('portada')) SIM.mod = con('simbolo', () => Simbolo3D(lienzo, { gl: MESA.g })); une();
      juntas.push(va.then(mio(() => SIM.mod && SIM.mod.prepara())).then(mio(ok => { if (!ok) SIM.mod = null; else { SIM.lista = true; TOPE.meta = INI.lista ? 1 : .3; } fin(); }), mio(() => { SIM.mod = null; fin(); }))); }),
    () => trae('canaima3d', () => { if (ON('canaima')) INI.mod = con('canaima', () => Canaima3D(lienzo, { transparente: true, gl: MESA.g })); une();
      juntas.push(va.then(mio(() => INI.mod && INI.mod.prepara())).then(mio(ok => { if (ok === false) INI.mod = null; INI.lista = !!INI.mod; if (SIM.lista && INI.lista) TOPE.meta = 1; fin(); }), mio(() => { INI.mod = null; fin(); }))); }),
    () => trae('edificio3d', crea('edificio')),
    () => trae('gpu3d', crea('gpu')),
    () => carga('m-colivri').then(() => { D.colivri = D.colivri || lee('m-colivri'); }),
    () => carga('m-redes').then(() => { if (D.redes) return; D.redes = lee('m-redes'); for (const k of ['v', 't', 'e']) D.redes[k] = new Int16Array(bytes(D.redes[k]).buffer); }),
    () => trae('lab3d', () => { l = con('lab', () => Lab3D(lienzo, [D.redes, D.colivri])); }),
    () => Promise.all([carga('m-real'), carga('m-nuestro')]).then(() => { D.real = D.real || lee('m-real'); D.nuestro = D.nuestro || lee('m-nuestro'); }),
    () => trae('robot3d', () => { if (ON('robot')) ROBOT.mod = con('robot', () => Robot3D(lienzo, { real: D.real, nuestro: D.nuestro, lab: D.colivri, transparente: true, gl: MESA.g })); juntas.push(va.then(mio(() => ROBOT.mod && ROBOT.mod.prepara())).then(mio(ok => { ROBOT.lista = !!ROBOT.mod && ok !== false; }), () => {}).then(mio(fin))); }),
    () => trae('redes3d', () => { if (ON('tesis')) REDES.mod = con('redes', () => Redes3D(lienzo, { datos: D.redes, transparente: true, gl: MESA.g })); juntas.push(va.then(mio(() => REDES.mod && REDES.mod.prepara())).then(mio(ok => { REDES.lista = !!REDES.mod && ok !== false; }), () => {}).then(mio(fin))); }),
    () => trae('samsam3d', crea('samsam')),
    () => trae('creditop3d', crea('creditop')),
    () => { E.armado = true; window.ESCENAS_ARMANDO = false; calienta(vez, falta); },
  ].map(seguro);
  const GR = [{ p: 'portada', h: [-2, -1, 0, 1, 8.2, 9.5], i: [1, 2] }, { p: 'andes', h: [2.4, 4.3, 5.9], i: [3] }, { p: 'tienda', h: [3.5], i: [4] }, { p: 'robot', h: [5.3, 6.4], i: [5, 6, 7, 8, 9, 10] }, { p: 'samsam', h: [6.8], i: [11] }, { p: 'creditop', h: [7.4], i: [12] }];
  if (pasos.length !== 14) throw new Error('el orden de arma() no corresponde a sus pasos');
  const falta = g => { const v = E.v == null ? -2 : E.v; return Math.min(...g.h.map(h => h >= v - .6 ? Math.abs(h - v) : 20 + v - h)); };
  const hace = i => pasos[i]().then(ok => { if (vez === armaN) { if (E.en) turno(MESA, E.en); fin(); } return ok; });
  const ahora = () => performance.now(), listos = () => GR.filter(g => !(g.no > ahora())), plazo = () => Math.max(0, Math.min(...GR.map(g => g.no > ahora() ? g.no : 1 / 0)) - ahora());
  const vuelve = red => { if (red) for (const g of GR) g.no = 0; return true; };
  (async () => { await hace(0);
    while (GR.length) {
      const L = listos();
      if (!L.length) { await Promise.all(juntas); if (vez !== armaN) return; if (listos().length) continue; window.ESCENAS_ARMANDO = false; vuelve(await espera(plazo())); if (vez !== armaN) return; window.ESCENAS_ARMANDO = true; continue; }
      const g = L.reduce((a, b) => falta(b) < falta(a) ? b : a), ya = g.p === 'portada';
      if (!ya) { let suelta; const deja = new Promise(si => { suelta = si; }), llega = [turnoDe(g.p, deja)]; if (L.length < GR.length) llega.push(espera(plazo(), deja).then(vuelve)); const otra = await Promise.race(llega); suelta(); if (otra || listos().some(o => falta(o) < falta(g))) continue; }
      const quedan = []; for (const i of g.i) { if (quedan.length && !ya) { quedan.push(i); continue; } if (!ya) await new Promise(libre); if (vez !== armaN) return; if (!await hace(i)) quedan.push(i); }
      if (quedan.length) { g.i = quedan; g.veces = (g.veces || 0) + 1; g.no = ahora() + tras(g.veces - 1); } else GR.splice(GR.indexOf(g), 1);
      adelanta(); if (ya || g.p === 'andes') await Promise.all(juntas); if (vez !== armaN) return;
    }
    await Promise.all(juntas); if (vez !== armaN) return;
    await hace(13); })();
}
if (hayGL) {
  enMovimiento().then(() => alPintar(arma));
  lienzo.addEventListener('webglcontextlost', e => {
    e.preventDefault(); armaN++;
    l = null; ROBOT.mod = REDES.mod = INI.mod = SIM.mod = null; ROBOT.lista = REDES.lista = false; INI.lista = SIM.lista = false; TOPE.v = TOPE.meta = 0; for (const k in ESCENAS) { ESCENAS[k].mod = null; ESCENAS[k].lista = false; }
    MESA.de = null; MESA.tex.clear(); E.armado = false; calla();
  });
  lienzo.addEventListener('webglcontextrestored', () => { lienzo.style.background = ''; arma(); });
}
pide();
