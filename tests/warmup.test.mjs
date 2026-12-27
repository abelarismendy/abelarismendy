// La primera llegada a una escena no debe detener la página: cada una se dibuja una vez antes, sin que se vea.
// Corre el código de la portada ya compilada con escenas de mentira. Uso: yarn build && yarn test
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const code = readFileSync(join(process.env.OUT ?? "out", "inicio/pagina.en.js"), "utf8");
const from = code.indexOf("const aLaVista");
const source = from < 0 ? "" : code.slice(from, code.indexOf("let armaN"));
const scenes = [...code.matchAll(/^ {2}(\w+): \{ (?:parte|usa): '/gm)].map(([, name]) => name);

// `shown`: la escena que la persona tiene delante. `log`: todo lo que pasa, en orden.
function page({ shown = "", saveData = false, renderer = "Apple GPU" } = {}) {
  const log = [];
  const scene = (name) => ({ prepara() {}, pinta: () => log.push(`draw ${name}`), camara: () => ({}), une() {} });
  const gl = new Proxy({ SIGNALED: 1 }, {
    get: (target, key) => target[key] ?? (key === "isContextLost" ? () => false : key === "getParameter" ? () => renderer : key === "getSyncParameter" ? () => 1 : key === "clear" ? () => log.push("clear") : () => {})
  });
  const E = { v: -2, rodo: 0, raf: 0, en: shown, tibio: 0, armado: true };
  const canvas = { style: { background: "before" } };
  const scope = {
    E,
    lienzo: canvas,
    F: {},
    MESA: { g: gl },
    VISIBLE: Symbol("visible"),
    QUIETA: 450,
    PEPPER: [0, 0, 0],
    SIM: { lista: true, mod: scene("symbol") },
    INI: { lista: true, mod: scene("laptop") },
    ROBOT: { lista: true, mod: scene("robot") },
    REDES: { lista: true, mod: scene("network") },
    FIN: {},
    PRO: { op: 0, mod: { pinta: () => log.push("draw apps") }, el: null },
    l: { suelo: () => [0, 0], pinta: () => log.push("draw lab") },
    // Una escena puede ser un tramo de otra (`usa`): las dos comparten módulo.
    ESCENAS: Object.fromEntries(scenes.map((name) => [name, { mod: scene(name), lista: true, cayo: false }])),
    window: {},
    navigator: { connection: { saveData } },
    document: { hidden: false, addEventListener() {} },
    performance: { now: () => 1e6 },
    requestAnimationFrame: (run) => queueMicrotask(run),
    cancelAnimationFrame() {},
    createImageBitmap: async () => ({ close() {} }),
    $: () => ({}),
    ON: () => true,
    anima: () => true,
    turno: (mesa, who) => log.push(`turn ${who}`),
    cuadro: () => log.push(`repaint ${E.en}`),
    olvidan() {},
    pide() {},
    trazos: (hour, faint) => log.push(faint ? "draw map" : "map back"),
    camRobot: () => ({}),
    camRedes: () => ({}),
    camara: () => ({}),
    sinDes: (camera) => camera,
    quieta: async () => {},
    libre: (run) => run(),
    yaTibias: () => log.push("scenes ready")
  };
  const run = new Function(...Object.keys(scope), `let armaN = 1; ${source}; return { calienta, calientaApps, otra: () => { armaN++; } };`);
  return { log, E, canvas, ...run(...Object.values(scope)) };
}

test("cada escena de la portada se dibuja una vez antes de que alguien llegue a ella", async () => {
  assert.ok(source, "ninguna escena se dibuja antes de su hora");
  assert.ok(scenes.length >= 6, "no se encontraron las escenas");
  const { log, calienta, calientaApps, E } = page();
  await calienta(1, () => 0);
  await calientaApps();
  for (const name of ["symbol", "laptop", "map", "robot", "lab", "network", ...scenes, "apps"]) assert.ok(log.includes(`draw ${name}`), `${name} se estrena al llegar`);
  assert.equal(E.tibio, 3);
});

test("un dibujo de prueba nunca llega a la pantalla: se borra y se repone la escena que había", async () => {
  assert.ok(source, "ninguna escena se dibuja antes de su hora");
  const { log, canvas, calienta } = page({ shown: "gpu" });
  await calienta(1, () => 0);
  const draws = log.flatMap((entry, i) => (/^draw (?!map|apps)/.test(entry) ? [i] : []));
  assert.ok(draws.length > 10);
  for (const i of draws) assert.deepEqual(log.slice(i + 1, i + 4), ["turn ", "clear", "repaint ·"], log[i]);
  for (const [i, entry] of log.entries()) if (entry === "draw map") assert.equal(log[i + 1], "map back");
  assert.equal(canvas.style.background, "before");
});

test("si el contexto de WebGL se pierde a mitad, el calentamiento viejo se detiene", async () => {
  assert.ok(source, "ninguna escena se dibuja antes de su hora");
  const { log, calienta, otra, E } = page();
  const running = calienta(1, () => 0);
  otra();
  await running;
  assert.equal(log.filter((entry) => entry.startsWith("draw")).length, 0);
  assert.equal(E.tibio, 0);
});

test("con ahorro de datos, calentar no adelanta la bajada de las apps", async () => {
  assert.ok(source, "ninguna escena se dibuja antes de su hora");
  for (const saveData of [false, true]) {
    const { log, calienta } = page({ saveData });
    await calienta(1, () => 0);
    assert.equal(log.includes("scenes ready"), !saveData);
  }
});

test("sin tarjeta gráfica no se calienta nada: cada dibujo tardaría segundos", async () => {
  assert.ok(source, "ninguna escena se dibuja antes de su hora");
  for (const renderer of ["ANGLE (Google, Vulkan (SwiftShader Device), SwiftShader driver)", "llvmpipe (LLVM 15)", "Microsoft Basic Render Driver"]) {
    const { log, calienta, calientaApps } = page({ renderer });
    await calienta(1, () => 0);
    await calientaApps();
    assert.deepEqual(log, [], renderer);
  }
});
