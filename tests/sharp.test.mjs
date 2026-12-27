// Un equipo lento baja la resolución para moverse, no para quedarse quieto. Antes, diez cuadros lentos dejaban la escena borrosa
// durante toda la visita. Uso: yarn build && yarn test
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import vm from "node:vm";

const OUT = process.env.OUT ?? "out";
const read = (name) => readFileSync(join(OUT, "inicio", name), "utf8");
const WIDTH = 1000;
const HEIGHT = 600;

// ── La página: su cuadro() de verdad. Lo que no importa aquí responde 0. ──
function engine(file, { lowered = false, card = true } = {}) {
  const code = read(file);
  const from = code.indexOf("const REPOSO");
  const start = from < 0 ? code.indexOf("function cuadro(ahora)") : from;
  const source = code.slice(start, code.indexOf("const remide", start));
  const window = { ESCENAS_BAJA: lowered, ESCENAS_NITIDO: 0 };
  const rules = code.slice(code.indexOf("const FINO ="), code.indexOf("\n", code.indexOf("const FINO =")));
  const drawn = [];
  const timers = new Map();
  const mouse = { v: 0, meta: 0, eps: 0.001, tau: 80 };
  let clock = 1000;
  let next = null;
  const zero = () => 0;
  const world = {
    window, GL: { antialias: card }, document: { hidden: false }, calma: { matches: false }, VEN: null, TAR: false, F: null, PRO: { mod: null },
    E: { y: 0, ys: 0, t: 0, uno: true, raf: 0, vh: HEIGHT, tramos: [{ s: 0, len: 5000, de: 0, a: 1, n: "x" }] },
    sueltos: [mouse], piezas: [], scrollY: 0, PAS: { px: 0 }, SAM: { i: -1 }, HR: { velo: [4, 5] }, ESCENAS: {},
    M: { on: { v: 0 } }, H1: { style: {} }, lamp: { style: {} }, SIM: { mod: null }, anima: () => false,
    lim: (x) => Math.min(1, Math.max(0, x)), mix: (a, b, k) => a + (b - a) * k, sm: zero, comienzo: zero, dibuja: () => ({ L: [0, 0] }),
    cuartos: () => drawn.push(window.ESCENAS_NITIDO >= 1 ? "sharp" : "short"), olvidan: () => drawn.push("forget"),
    requestAnimationFrame: (run) => ((next = run), 1),
    setTimeout: (run, ms) => { const id = timers.size + 1; timers.set(id, { run, at: clock + ms }); return id; },
    clearTimeout: (id) => timers.delete(id),
  };
  const names = new Proxy(world, { has: (_, key) => key !== "undefined" && !(key in globalThis && !(key in world)), get: (target, key) => (key === Symbol.unscopables ? undefined : key in target ? target[key] : zero) });
  const { pide, enMarcha, FINO, MOVIDO } = new Function("world", `with (world) { ${rules}; ${source}; return { pide, enMarcha, FINO, MOVIDO }; }`)(names);
  // Pasan `ms` milisegundos, con un cuadro cada 16.
  const run = (ms) => {
    for (const end = clock + ms; clock < end; clock += 16) {
      for (const [id, timer] of timers) if (timer.at <= clock) { timers.delete(id); timer.run(); }
      if (next) { const frame = next; next = null; frame(clock); }
    }
    return drawn.splice(0);
  };
  enMarcha();
  return { run, window, FINO, MOVIDO, scroll: (y) => ((world.scrollY = y), pide()), point: (x) => ((mouse.meta = x), pide()),
    measure: (width) => { world.mide = () => { world.E.medir = false; world.E.vw = width; }; world.E.medir = true; pide(); } };
}

for (const file of ["pagina.en.js", "pagina.es.js"]) {
  test(`${file}: al parar, la escena se dibuja una sola vez completa, y al moverse vuelve a la medida corta`, () => {
    const page = engine(file, { lowered: true });
    page.scroll(800);
    const first = page.run(2000);
    assert.ok(first.filter((one) => one === "short").length > 10, "en movimiento usa la medida corta");
    assert.deepEqual(first.slice(-2), ["forget", "sharp"], "al parar no se dibujó completa");
    assert.equal(first.filter((one) => one === "sharp").length, 1);
    assert.deepEqual(page.run(3000), [], "en reposo no hay cuadros");

    page.scroll(1600);
    assert.equal(page.run(64)[0], "short", "el primer cuadro del movimiento ya va corto");
    assert.equal(page.run(2000).at(-1), "sharp");

    page.point(1);      // el ratón también mueve la escena
    assert.equal(page.run(64)[0], "short");
    assert.equal(page.run(2000).at(-1), "sharp");
  });

  test(`${file}: si ninguna escena bajó la resolución, al parar no se dibuja nada más`, () => {
    const page = engine(file);
    page.scroll(800);
    const drawn = page.run(3000);
    assert.ok(drawn.length > 10 && drawn.every((one) => one === "short"));
  });

  test(`${file}: sin tarjeta gráfica, al parar se dibuja más grande de lo que se ve, porque el lienzo no suaviza bordes`, () => {
    const page = engine(file, { card: false });
    assert.ok(page.MOVIDO < 1 && page.FINO > 1);
    page.scroll(800);
    page.run(64);
    assert.equal(page.window.ESCENAS_NITIDO, page.MOVIDO, "se mueve con menos resolución desde el primer cuadro");
    assert.deepEqual(page.run(3000).slice(-2), ["forget", "sharp"]);
    assert.equal(page.window.ESCENAS_NITIDO, page.FINO);
    page.scroll(1600);
    page.run(64);
    assert.equal(page.window.ESCENAS_NITIDO, page.MOVIDO);
  });

  test(`${file}: sin tarjeta gráfica, mientras se arrastra el borde de la ventana la escena va a la medida corta`, () => {
    const page = engine(file, { card: false });
    page.measure(1440);
    assert.equal(page.run(2000).at(-1), "sharp");
    const drag = [];
    for (let i = 1; i <= 20; i++) { page.measure(1440 - i * 8); drag.push(...page.run(16)); }
    assert.ok(drag.length >= 20 && drag.every((one) => one === "short"), "cada paso del arrastre se dibujó completo");
    assert.deepEqual(page.run(3000).slice(-2), ["forget", "sharp"], "al soltar no volvió a verse nítida");
    page.measure(1280);      // medir otra vez sin que cambie el tamaño no es moverse
    assert.deepEqual(page.run(3000), ["sharp"]);
  });
}

// ── Las escenas: el Pepper y las redes con un WebGL de mentira y un reloj que va lento. ──
function openScenes() {
  let clock = 0;
  let after = [];
  const constants = new Map();
  const canvas = {
    clientWidth: WIDTH, clientHeight: HEIGHT, width: 0, height: 0, style: {}, dataset: {}, addEventListener() {}, removeEventListener() {},
    getBoundingClientRect: () => ({ width: WIDTH, height: HEIGHT, top: 0, bottom: HEIGHT, left: 0, right: WIDTH }),
  };
  const answers = { getExtension: () => null, getProgramParameter: () => true, getShaderParameter: () => true, getProgramInfoLog: () => "", getError: () => 0, getAttribLocation: () => 0, isContextLost: () => false, getParameter: () => 4096 };
  const gl = new Proxy({ canvas }, {
    get(target, name) {
      if (name in target || typeof name === "symbol") return target[name];
      if (name === "checkFramebufferStatus") return () => gl.FRAMEBUFFER_COMPLETE;
      if (/^[A-Z][A-Z0-9_]+$/.test(name)) { if (!constants.has(name)) constants.set(name, /^TEXTURE\d+$/.test(name) ? 10000 + Number(name.slice(7)) : constants.size + 20000); return constants.get(name); }
      return answers[name] ?? (() => (name.startsWith("create") ? {} : undefined));
    },
  });
  canvas.getContext = () => gl;
  const window = {
    addEventListener() {}, removeEventListener() {}, devicePixelRatio: 1, innerWidth: WIDTH, innerHeight: HEIGHT, console, atob, setTimeout, clearTimeout,
    requestAnimationFrame: (run) => after.push(run), requestIdleCallback: (run) => setImmediate(run), performance: { now: () => clock }, document: { hidden: false, addEventListener() {} },
  };
  window.window = window;
  const page = vm.createContext(window);
  for (const name of ["datos-colivri", "datos-redes", "datos-real", "datos-nuestro", "robot3d", "redes3d"]) vm.runInContext(read(`${name}.js`), page, { filename: `${name}.js` });
  const { Robot3D, Redes3D } = vm.runInContext("({ Robot3D, Redes3D })", page);
  const data = window.DATOS;
  for (const key of ["v", "t", "e"]) if (typeof data["m-redes"][key] === "string") data["m-redes"][key] = new Int16Array(Uint8Array.from(Buffer.from(data["m-redes"][key], "base64")).buffer);
  const slowly = (scene, t, ms) => { scene.pinta({ t }); clock += ms; for (const run of after.splice(0)) run(clock); };
  return { canvas, window, slowly, scenes: {
    robot: () => Robot3D(canvas, { real: data["m-real"], nuestro: data["m-nuestro"], lab: data["m-colivri"], transparente: true, gl }),
    redes: () => Redes3D(canvas, { datos: data["m-redes"], transparente: true, gl }),
  } };
}

for (const name of ["robot", "redes"]) {
  test(`${name}: con el equipo lento se mueve con menos resolución, avisa, y se dibuja completa cuando la página lo pide`, async () => {
    const { canvas, window, slowly, scenes } = openScenes();
    const scene = scenes[name]();
    assert.ok(await scene.prepara());
    slowly(scene, 0.4, 16);
    assert.equal(canvas.width, WIDTH);
    assert.ok(!window.ESCENAS_BAJA, "un equipo rápido no avisa nada");
    for (let i = 1; i < 14; i++) slowly(scene, 0.4 + i / 1000, 60);
    assert.ok(canvas.width < WIDTH * 0.8, "no bajó la resolución");
    assert.equal(window.ESCENAS_BAJA, true, "la página no se entera de que bajó");
    window.ESCENAS_NITIDO = true;
    slowly(scene, 0.42, 400);
    assert.equal(canvas.width, WIDTH, "quieta sigue borrosa");
    window.ESCENAS_NITIDO = false;
    slowly(scene, 0.421, 60);
    assert.ok(canvas.width < WIDTH * 0.8);
  });
}

test("todas las escenas que bajan la resolución avisan y saben volver", () => {
  const scenes = readdirSync(join(OUT, "inicio")).filter((name) => /3d\.js$/.test(name) && /calidad/.test(read(name)));
  assert.ok(scenes.length >= 9, `solo ${scenes.length} escenas`);
  for (const name of scenes) {
    const code = read(name);
    assert.match(code, /ESCENAS_NITIDO ?\|\| ?(this\.)?calidad/, `${name}: no sabe dibujarse completa`);
    for (const [, rest] of code.matchAll(/calidad=\.6\d;(.{0,40})/g)) assert.match(rest, /^window\.ESCENAS_BAJA=true/, `${name}: baja sin avisar`);
  }
});
