// Mientras las escenas se dibujan por adelantado, lo que la persona ve no puede faltar, ni un cuadro.
// Corre el reparto del lienzo, el cierre y el calentamiento de la página ya compilada, con el símbolo de verdad y un WebGL de
// mentira que recuerda qué hay dibujado.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

const read = (path) => readFileSync(join(process.env.OUT ?? "out", path), "utf8");
const code = read("inicio/pagina.en.js");
const symbolCode = read("inicio/simbolo3d.js");
const from = code.indexOf("const aLaVista");
const warmup = from < 0 ? "" : code.slice(from, code.indexOf("let armaN"));
const scenes = [...code.matchAll(/^ {2}(\w+): \{ (?:parte|usa): '/gm)].map(([, name]) => name);

function pick(name) {
  const start = code.search(new RegExp(`^function ${name}\\(`, "m"));
  if (start < 0) return "";
  let depth = 0;
  for (let i = code.indexOf("{", code.indexOf(")", start)); ; i++) {
    if (code[i] === "{") depth++;
    if (code[i] === "}" && --depth === 0) return code.slice(start, i + 1);
  }
}
const canvasCode = ["turno", "olvidan", "toma", "llega", "calla", "muestra", "cierre"].map(pick).join("\n");

const END = 9000;
const settle = () => new Promise((resolve) => setImmediate(resolve));

// `draw(scene, n)` corre en mitad del ensayo n; `card()` dice si la tarjeta ya terminó.
async function stage({ start = 0, draw = () => {}, card = () => true } = {}) {
  const now = { ms: 1e4, scroll: start, shown: "", lost: false, era: 0, frames: [], quiet: [], listeners: [], drawn: [], symbols: 0, ready: 0, logged: [] };
  const size = { width: 0, height: 0 };
  const style = { background: "", visibility: "", opacity: "", transform: "" };
  // Cambiar el tamaño del lienzo también lo borra.
  const canvas = { clientWidth: 1440, clientHeight: 789, style, get width() { return size.width; }, set width(v) { size.width = v; now.shown = ""; }, get height() { return size.height; }, set height(v) { size.height = v; now.shown = ""; } };
  const calls = {
    SIGNALED: 1,
    isContextLost: () => now.lost,
    getExtension: () => null,
    getParameter: () => "Apple GPU",
    getProgramParameter: () => true,
    // Lo que se le pidió a la tarjeta antes de una pérdida de contexto no termina nunca.
    fenceSync: () => ({ era: now.era }),
    getSyncParameter: (sync) => (card(now) && sync.era === now.era ? 1 : 0),
    clear: () => (now.shown = ""),
    drawArraysInstanced: () => { now.shown = "symbol"; now.symbols++; }
  };
  const gl = new Proxy(calls, { get: (own, key) => own[key] ?? (/^[A-Z_0-9]+$/.test(key) ? key : () => ({})) });
  const requestAnimationFrame = (run) => now.frames.push(run);
  const symbol = new Function("devicePixelRatio", "requestAnimationFrame", "window", `${symbolCode}\nreturn Simbolo3D;`)(1, requestAnimationFrame, {})(canvas, { gl });
  await symbol.prepara();
  const scene = (name) => ({ camara: () => ({}), pinta() { canvas.width = 900; now.shown = name; now.drawn.push(name); draw(name, now.drawn.length, now); } });
  const E = { v: -2, vw: 1440, vh: 789, y: start, ys: start, rodo: 0, raf: 0, t: 0, en: "", fija: "", tibio: 0, armado: true };
  const FIN = { s: END, rec: 1, f: "", ty: "" };
  const SIM = { lista: true, mod: symbol, f: "" };
  const scope = {
    E, FIN, SIM, lienzo: canvas, F: {}, MESA: { c: canvas, g: gl, de: null, tex: new Map() }, VISIBLE: Symbol("visible"), QUIETA: 450, PEPPER: [0, 0, 0], ARMA: 0.46, llegaT: 0,
    INI: { lista: true, mod: scene("laptop") }, ROBOT: { lista: true, mod: scene("robot") }, REDES: { lista: true, mod: scene("network") },
    PRO: { op: 0, el: null, mod: { pinta: () => now.drawn.push("apps") } }, l: { suelo: () => [0, 0], pinta: () => scene("lab").pinta() },
    ESCENAS: Object.fromEntries(scenes.map((name) => [name, { mod: scene(name), lista: true, cayo: false, firma: "" }])),
    window: {}, navigator: {}, document: { hidden: false, addEventListener: (_, run) => now.listeners.push(run) }, console: { info: (...words) => now.logged.push(words.join(" ")) },
    performance: { now: () => now.ms }, requestAnimationFrame, cancelAnimationFrame() {}, setTimeout: () => 0, clearTimeout() {}, createImageBitmap: async () => ({ close() {} }),
    raiz: { classList: { add() {}, remove() {} } }, resp: { style: {} }, $: () => ({}), ON: () => true, anima: () => true, trazos() {},
    sm: (a, b, x) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); }, lim: (x) => Math.min(1, Math.max(0, x)),
    camRobot: () => ({}), camRedes: () => ({}), camara: () => ({}), sinDes: (camera) => camera, libre: (run) => run(), yaTibias: () => now.ready++,
    quieta: () => new Promise((resolve) => now.quiet.push(resolve)), pide: () => { if (!E.raf) E.raf = requestAnimationFrame(scope.cuadro); },
    // El cuadro de la página, resumido: la portada, un trecho sin escena y el cierre. Un salto tarda un cuadro en cruzar ese trecho.
    cuadro: (time) => {
      E.raf = 0; E.y = now.scroll; E.fin = false;
      E.ys = E.t && Math.abs(E.y - E.ys) > 500 ? E.y : Math.abs(E.y - E.ys) > 500 ? (E.y + E.ys) / 2 : E.y;
      E.v = E.ys > END - 789 ? 9 : E.ys < 500 ? -2 : 4; page.cierre(E.v);
      if (E.v === -2) { page.toma("simbolo"); page.muestra(1); if (SIM.f !== "0") { SIM.f = "0"; symbol.pinta({ t: 0, fuerza: true }); } } else if (E.v === 4) page.calla();
      E.t = time; if (E.ys !== E.y) scope.pide(); else E.t = 0;
    }
  };
  const page = new Function(...Object.keys(scope), `let armaN = 1; ${canvasCode}\n${warmup}\nreturn { toma, calla, muestra, cierre, calienta, calientaApps, otra: () => ++armaN };`)(...Object.values(scope));
  // El contexto se pierde y vuelve antes del cuadro siguiente: empieza otro armado.
  const relose = () => { now.era++; return page.otra(); };
  const visible = () => style.visibility === "visible" && !style.transform && style.opacity !== "0.00" && now.shown === "symbol";
  // Un cuadro del navegador: primero avisa del scroll, después corre lo pedido. Al terminar se mira la pantalla.
  const frame = async (check = true) => {
    now.ms += 50;
    if (now.moved !== now.scroll) { if (now.moved !== undefined) E.rodo = now.ms; now.moved = now.scroll; scope.pide(); }
    for (const run of now.frames.splice(0)) run(now.ms);
    await settle();
    if (now.ms - E.rodo >= 450) for (const resolve of now.quiet.splice(0)) resolve();
    await settle();
    if (check && E.en) assert.ok(visible(), `con «${E.en}» delante, el lienzo muestra «${now.shown}» (${JSON.stringify(style)})`);
  };
  await frame(false);
  return { ...page, relose, now, E, scope, canvas, visible, frame, run: async (frames, check) => { for (let i = 0; i < frames; i++) await frame(check); } };
}

test("si alguien salta al final en cualquier momento del calentamiento, el símbolo nunca falta", async () => {
  assert.ok(warmup, "la página no se calienta");
  // El orden malo: el scroll cambia entre el dibujo de prueba y la reposición, y el aviso llega en el cuadro siguiente.
  for (let when = 1; when <= 22; when++) {
    const page = await stage({ draw: (_, n, now) => { if (n === when) now.scroll = END + 1; } });
    page.calienta(1, () => 0);
    await page.run(150);
    assert.equal(page.E.en, "cierre", `salto en el ensayo ${when}`);
    assert.ok(page.visible(), `salto en el ensayo ${when}`);
    assert.equal(page.E.tibio, 1, "después del salto termina de calentar");
  }
  // Y en cualquier cuadro mientras espera a la tarjeta.
  for (let when = 1; when <= 40; when += 3) {
    const page = await stage();
    page.calienta(1, () => 0);
    await page.run(when);
    page.now.scroll = END + 1;
    await page.run(150);
    assert.ok(page.E.en === "cierre" && page.visible(), `salto en el cuadro ${when}`);
  }
});

test("si el lienzo queda vacío durante el último ensayo, la escena que está delante vuelve en un cuadro, aunque su momento no haya cambiado", async () => {
  assert.ok(warmup, "la página no se calienta");
  const whole = await stage();
  whole.calienta(1, () => 0);
  await whole.run(150);
  const last = whole.now.drawn.length;
  for (const start of [0, END + 1]) {
    let before = 0;
    const page = await stage({ start, card: (now) => { if (!before && now.drawn.length === last) { before = now.symbols; now.shown = ""; } return true; } });
    page.calienta(1, () => 0);
    for (let i = 0; i < 300 && !before; i++) await page.frame(false);
    assert.ok(before, "no llegó al último ensayo");
    await page.run(20, false);
    assert.ok(page.visible(), start ? "el cierre se quedó sin símbolo" : "la portada se quedó sin símbolo");
    assert.equal(page.now.symbols - before, 1, "volver a pintar cuesta un cuadro");
  }
});

test("un ensayo que falla o que tarda demasiado es el último: la página sigue como si no se calentara", async () => {
  assert.ok(warmup, "la página no se calienta");
  const bad = {
    falla: { draw: (_, n) => { if (n === 3) throw new Error("no se pudo dibujar"); } },
    tarda: { card: (now) => now.drawn.length !== 3 || (now.until ??= now.ms + 2600) < now.ms }
  };
  for (const [name, options] of Object.entries(bad)) {
    const page = await stage(options);
    page.calienta(1, () => 0).catch(() => {});
    await page.run(300);
    assert.equal(page.now.drawn.length, 3, `${name}: siguió calentando`);
    assert.equal(page.now.ready, 0, `${name}: adelantó las apps`);
    assert.equal(page.scope.window.ESCENAS_ARMANDO, false, `${name}: la página cree que sigue armando`);
    assert.ok(page.visible(), name);
    // Ni las apps ni un armado nuevo (si se pierde el contexto) lo vuelven a intentar.
    page.calientaApps();
    page.calienta(page.otra(), () => 0);
    await page.run(100);
    assert.equal(page.now.drawn.length, 3, `${name}: lo volvió a intentar`);
    page.now.scroll = END + 1;
    await page.run(20);
    assert.ok(page.E.en === "cierre" && page.visible(), `${name}: el cierre se quedó sin símbolo`);
  }
});

test("el tiempo con la pestaña escondida no cuenta como demora", async () => {
  assert.ok(warmup, "la página no se calienta");
  const page = await stage({ card: (now) => { if (now.drawn.length === 3 && !now.away) { now.away = true; for (const run of now.listeners) run(); now.ms += 60000; for (const run of now.listeners) run(); } return true; } });
  page.calienta(1, () => 0);
  await page.run(200);
  assert.equal(page.E.tibio, 1);
  assert.deepEqual(page.now.logged, []);
});

test("si el contexto se pierde y vuelve en mitad de un ensayo, no cuenta como fallo y se calienta de nuevo", async () => {
  assert.ok(warmup, "la página no se calienta");
  let again = 0;
  const page = await stage({ card: (now) => { if (now.drawn.length === 3 && !now.era) again = page.relose(); return true; } });
  page.calienta(1, () => 0);
  await page.run(20);
  assert.ok(again, "no llegó al ensayo");
  page.calienta(again, () => 0);
  await page.run(500);
  assert.deepEqual(page.now.logged, []);
  assert.equal(page.E.tibio, 1, "no volvió a calentar");
  assert.ok(page.visible());
});
