import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

const OUT = process.env.OUT ?? "out";
const PAGES = ["inicio/pagina.en.js", "inicio/pagina.es.js"];
const read = (path) => readFileSync(join(OUT, path), "utf8");
const FAST = 200; // el reloj de estas pruebas corre 200 veces más rápido
const tick = (ms = 5) => new Promise((resolve) => setTimeout(resolve, ms));
const until = async (done, what) => {
  for (let i = 0; i < 800; i++, await tick()) if (done()) return;
  assert.fail(`no pasó: ${what}`);
};

// El arma() de verdad de la página, con escenas y archivos de mentira. `load(name)` responde por cada archivo;
// `ready[scene]` es lo que contesta prepara().
function builder(file, { load = async () => {}, ready = {}, near = async () => {}, saveData = false, far = [], context = () => ({}), without3d = () => {} } = {}) {
  const code = read(file);
  const waits = code.slice(code.indexOf("const espera ="), code.indexOf("const ATASCO"));
  const turns = code.match(/^const cerca = .*$/m)[0] + "\n" + code.match(/^const turnoDe = .*$/m)[0];
  const build = code.match(/^let armaN = 0;[\s\S]*?\n}\n/m)[0];
  const made = {};
  const prepared = {};
  const events = new Set();
  const scene = (name) => () => {
    made[name] = (made[name] ?? 0) + 1;
    return { une() {}, prepara: async () => ((prepared[name] = (prepared[name] ?? 0) + 1), ready[name] ?? true) };
  };
  const start = performance.now();
  const clock = { now: () => (performance.now() - start) * FAST };
  const entry = (name) => ({ parte: name, crea: scene(name), mod: null, lista: false, cayo: false, firma: "" });
  const world = {
    window: {}, performance: clock, console: { info() {} }, innerHeight: 100,
    document: {}, navigator: { connection: { saveData } },
    setTimeout: (run, ms, ...args) => setTimeout(run, ms / FAST, ...args), clearTimeout,
    addEventListener: (kind, run) => events.add(run) && (run.kind = kind),
    removeEventListener: (kind, run) => events.delete(run),
    RUTAS: {}, $: (query) => (query.startsWith("#") ? { textContent: '{"v":"","t":"","e":""}' } : { getBoundingClientRect: () => ({ top: far.some((part) => query.includes(part)) ? 1e6 : 0 }) }),
    E: { v: -2, armado: false }, MESA: { g: null }, GL: {}, TOPE: {}, lienzo: { getContext: () => context() }, creaLienzo: () => context(), conAviso: (gl) => gl, sin3D: () => without3d(),
    SIM: { mod: null, lista: false }, INI: { mod: null, lista: false }, ROBOT: { mod: null, lista: false }, REDES: { mod: null, lista: false },
    ESCENAS: Object.fromEntries(["edificio", "gpu", "samsam", "creditop"].map((name) => [name, entry(name)])),
    Simbolo3D: scene("simbolo"), Canaima3D: scene("canaima"), Lab3D: scene("lab"), Robot3D: scene("robot"), Redes3D: scene("redes"),
    ON: () => true, turno() {}, limpio: (_, run) => run(), remide() {}, adelanta() {}, respalda() {}, l: null,
    libre: (run) => setTimeout(run, 0), quieta: near, carga: load
  };
  const names = Object.keys(world);
  const api = new Function(...names, `${waits}\n${turns}\n${build}\nreturn { arma, pierde: () => armaN++ };`)(...names.map((name) => world[name]));
  const online = () => [...events].filter((run) => run.kind === "online").forEach((run) => run());
  return { ...api, world, made, prepared, online, clock, listening: () => [...events].filter((run) => run.kind === "scroll").length };
}

const lost = (name) => Object.assign(new Error(`no llegó ${name}`), { red: true });

// Lo que corre en el <head>, con un navegador de mentira. Devuelve las clases que quedan y cuántos contextos 3D creó.
function head({ knows = true, works = true, calm = false, stored = {} } = {}) {
  const code = read("index.html").match(/<script>(\(function \(r\) \{ r\.classList\.add\('js'\);[\s\S]*?\}\)\(document\.documentElement\);)/)[1];
  const classes = new Set();
  let contexts = 0;
  const document = {
    documentElement: { classList: { add: (name) => classes.add(name) } },
    createElement: () => ({ getContext: () => (contexts++, works ? { getExtension: () => null } : null) })
  };
  const localStorage = { getItem: (key) => stored[key] ?? null, removeItem: (key) => delete stored[key] };
  new Function("document", "window", "localStorage", "matchMedia", code)(document, knows ? { WebGL2RenderingContext: class {} } : {}, localStorage, () => ({ matches: calm }));
  return { classes: [...classes], contexts, stored };
}

test("abrir la página no crea un contexto 3D antes de mostrar el texto", () => {
  assert.deepEqual(head(), { classes: ["js", "gl", "anima"], contexts: 0, stored: {} });
  assert.deepEqual(head({ calm: true }).classes, ["js", "gl"]);
  assert.deepEqual(head({ knows: false }), { classes: ["js"], contexts: 0, stored: {} });
});

test("un equipo que no pudo con el 3D empieza quieto la próxima vez, y vuelve si ya puede", () => {
  assert.deepEqual(head({ works: false, stored: { "abel-sin-3d": "1" } }), { classes: ["js"], contexts: 1, stored: { "abel-sin-3d": "1" } });
  assert.deepEqual(head({ stored: { "abel-sin-3d": "1" } }), { classes: ["js", "gl", "anima"], contexts: 1, stored: {} });
});

test("si el navegador no puede crear el contexto, la página pasa a su versión quieta y no arma nada", async () => {
  for (const file of PAGES) {
    let quiet = 0;
    const page = builder(file, { context: () => null, without3d: () => (quiet++, page.pierde()) });
    page.arma();
    await until(() => quiet, "la versión quieta");
    await tick(60);
    assert.equal(quiet, 1, file);
    assert.deepEqual(page.made, {}, `${file}: armó escenas sin contexto`);

    // Y la versión quieta de verdad: sin las clases que animan, y con la seña para la próxima vez.
    const code = read(file).match(/^function sin3D\(\).*$/m)[0];
    const classes = new Set(["js", "gl", "anima"]);
    const apps = new Set();
    const stored = {};
    const done = [];
    const state = new Function("raiz", "PRO", "window", "localStorage", "calla", "remide", `let hayGL = true, armaN = 1; const desanima = () => remide("desanima"); ${code}\nsin3D(); return { hayGL, armaN };`)(
      { classList: { remove: (...names) => names.forEach((name) => classes.delete(name)) } }, { el: { classList: apps } }, {},
      { setItem: (key, value) => (stored[key] = value) }, () => done.push("calla"), (name) => done.push(name ?? "remide"));
    assert.deepEqual(state, { hayGL: false, armaN: 2 }, file);
    assert.deepEqual([...classes], ["js"], file);
    assert.deepEqual([...apps], ["al-no"], file);
    assert.deepEqual(stored, { "abel-sin-3d": "1" }, file);
    assert.deepEqual(done, ["desanima", "calla", "remide"], file);
  }
});

test("al quedar quieta con la página abierta, ningún texto se queda oculto", () => {
  for (const file of PAGES) {
    const code = read(file);
    const listener = code.match(/^calma\.addEventListener\('change', .*$/m)[0];
    const clean = code.match(/^function desanima\(\) \{[\s\S]*?^\}/m)?.[0] ?? "";
    const text = (style = {}) => ({ style: { opacity: "0", visibility: "hidden", transform: "translateY(-9px)", fontSize: "20px", ...style } });
    const word = { _q: 0.4, style: { color: "rgb(9 9 9)" } };
    const piece = { op: 0, sube: 9, od: 0, pega: text(), dice: text(), pies: [{ o: 0, el: text() }] };
    let change;
    let moving = true;
    const calma = { matches: true, addEventListener: (_, run) => (change = run) };
    const raiz = { classList: { toggle: (_, on) => (moving = on) } };
    new Function("calma", "raiz", "piezas", "GRIS", "CR", "anima", "remide", "hayGL", `${clean}\n${listener}`)(calma, raiz, [piece], { el: [word] }, { b: null }, () => moving, () => {}, true);
    change();
    for (const { style } of [piece.pega, piece.dice, piece.pies[0].el]) assert.deepEqual(Object.values(style), ["", "", "", ""], file);
    assert.equal(word.style.color, "", file);
    // Lo recordado se borra: al volver la animación, el primer cuadro vuelve a escribirlo todo.
    assert.deepEqual([piece.op, piece.sube, piece.od, piece.pies[0].o, word._q], [null, null, null, null, null], file);
  }
});

test("las escenas se arman cuando el texto ya se pintó, y aunque el navegador no avise", async () => {
  for (const file of PAGES) {
    const code = read(file).match(/^const alPintar = [\s\S]*?^(?=\S)/m)[0];
    const run = ({ api = true, idle = true, painted = false } = {}) => {
      const log = { built: 0, frames: 0, notify: null, stopped: 0 };
      let entries = painted ? ["first-contentful-paint"] : [];
      class Observer {
        static supportedEntryTypes = ["paint"];
        constructor(seen) { log.notify = (name) => (entries.push(name), seen()); }
        observe() { if (painted) setTimeout(() => log.notify("first-contentful-paint"), 0); }
        disconnect() { log.stopped++; }
      }
      const frame = (done) => setTimeout(() => (log.frames++, done()), 1);
      new Function("document", "window", "performance", "requestAnimationFrame", "setTimeout", "build", `${code}\nalPintar(build);`)({ hidden: false, addEventListener() {} },
        { ...(api && { PerformanceObserver: Observer }), ...(idle && { requestIdleCallback() {} }) }, { getEntriesByName: (name) => entries.filter((entry) => entry === name) }, frame, (done, ms) => setTimeout(done, ms / FAST), () => log.built++);
      return log;
    };
    const page = run();
    await tick(8);
    page.notify("first-paint");
    await tick(2);
    assert.equal(page.built, 0, `${file}: armó antes de que se viera el texto`);
    page.notify("first-contentful-paint");
    await until(() => page.built === 1, "arma al pintarse el texto");
    await tick(40);
    assert.equal(page.built, 1, `${file}: armó dos veces`);
    assert.equal(page.stopped, 1, file);
    const silent = run();
    await until(() => silent.built === 1, "arma aunque el navegador no avise");
    const old = run({ api: false });
    await until(() => old.built === 1, "arma en un navegador sin ese aviso");
    assert.equal(old.frames, 2, file);
    // Safari sí tiene el aviso, pero lo entrega tarde: no se espera.
    const safari = run({ idle: false });
    await until(() => safari.built === 1, "arma en Safari");
    assert.equal(safari.frames, 2, file);
    assert.equal(safari.notify, null, `${file}: espera el aviso tardío de Safari`);
  }
});

test("un archivo que llega después de perder el contexto no crea la escena dos veces", async () => {
  for (const file of PAGES) {
    let arrive;
    const late = new Promise((resolve) => (arrive = resolve));
    let asked = 0;
    const page = builder(file, { load: (name) => (name === "edificio3d" ? (asked++, late) : Promise.resolve()) });
    page.arma();
    await until(() => asked === 1, "el primer armado pide el edificio");
    page.pierde();
    page.arma();
    await until(() => asked === 2, "el segundo armado lo pide también");
    arrive();
    await until(() => page.world.E.armado, "todo listo");
    assert.equal(page.made.edificio, 1, `${file}: el armado abandonado también creó la escena`);
    assert.equal(page.prepared.edificio, 1, file);
  }
});

test("si una escena no se pudo preparar, la página no la da por lista", async () => {
  for (const file of PAGES) {
    const page = builder(file, { ready: { canaima: false, robot: false, redes: false } });
    page.arma();
    await until(() => page.world.E.armado, "todo listo");
    for (const name of ["INI", "ROBOT", "REDES"]) assert.equal(page.world[name].lista, false, `${file}: ${name} quedó sin su dibujo y sin su foto`);
    assert.equal(page.world.SIM.lista, true, file);
  }
});

test("cada archivo que falla espera su propio plazo, y si vuelve la red se piden todos ya", async () => {
  for (const file of PAGES) {
    const asked = { edificio3d: [], creditop3d: [] };
    let page;
    const fails = { edificio3d: 99, creditop3d: 99 };
    page = builder(file, {
      load: async (name) => {
        if (!(name in asked)) return;
        asked[name].push(page.clock.now());
        if (asked[name].length <= fails[name]) throw lost(name);
      }
    });
    // El edificio ya va por su cuarta espera cuando Creditop falla por primera vez.
    page.arma();
    await until(() => asked.edificio3d.length >= 5 && asked.creditop3d.length >= 5, "cinco intentos de cada uno");
    for (const [name, times] of Object.entries(asked))
      times.slice(1, 5).forEach((time, i) => assert.ok(time - times[i] > 1000 * 2 ** i * 0.95, `${file}: ${name} se pidió antes de tiempo (${Math.round(time - times[i])} ms en vez de ${1000 * 2 ** i})`));
    fails.edificio3d = fails.creditop3d = 0;
    page.online();
    const back = page.clock.now();
    await until(() => page.world.E.armado, "todo listo al volver la red");
    assert.ok(page.clock.now() - back < 12000, `${file}: volvió la red y siguió esperando`);
  }
});

test("un archivo que falla una y otra vez no va dejando escuchas del scroll", async () => {
  for (const file of PAGES) {
    let asked = 0;
    let over = false;
    // Con ahorro de datos cada escena espera a que se acerquen a ella. El edificio está cerca y falla; las demás, lejos.
    const page = builder(file, {
      saveData: true,
      far: ["tienda", "robot", "samsam", "creditop"],
      load: async (name) => {
        if (name === "edificio3d" && !over && ++asked) throw lost(name);
      }
    });
    page.arma();
    await until(() => asked >= 5, "cinco intentos");
    const listening = page.listening();
    over = true; // que el archivo llegue y la prueba pueda acabar
    assert.ok(listening <= 1, `${file}: quedaron ${listening} escuchas`);
  }
});

test("una escena que esperaba a la tarjeta gráfica no pregunta para siempre si el contexto se perdió y volvió", async () => {
  const files = readdirSync(join(OUT, "inicio")).filter((file) => file.endsWith(".js") && read(join("inicio", file)).includes("COMPLETION_STATUS_KHR") && file !== "lab3d.js" && !file.startsWith("pagina."));
  assert.ok(files.length >= 8, `solo ${files.length} escenas esperan a la tarjeta`);
  for (const file of files) {
    const wait = read(join("inicio", file)).match(/do ?\{?await descanso\(\);?\}? ?while\([^;]*COMPLETION_STATUS_KHR.*?\);|while\([^;]*COMPLETION_STATUS_KHR.*?\)await new Promise\(.*?\)\);/)?.[0];
    assert.ok(wait, `${file}: no se encontró su espera`);
    // Un programa de antes de la pérdida ya no es de este contexto: preguntar por él contesta null.
    const run = (answers) => {
      let asked = 0;
      const gl = { getProgramParameter: () => (asked < answers.length ? answers[asked++] : (asked++, answers.at(-1))) };
      const ext = { COMPLETION_STATUS_KHR: 1 };
      const done = new Function("gl", "ext", "paralelo", "p", "id", "descanso", "window", `return (async () => { ${wait} return true; })();`)(gl, ext, ext, {}, {}, tick, {});
      return Promise.race([done, tick(400).then(() => false)]).finally(() => (answers.length = 0, answers.push(true))).then((ended) => ({ ended, asked }));
    };
    assert.deepEqual(await run([false, false, true]), { ended: true, asked: 3 }, `${file}: ya no espera a que termine de compilar`);
    assert.equal((await run([false, null])).ended, true, `${file}: sigue preguntando`);
  }
});

test("la página se vuelve a pedir si se cuelga, y si falla siempre no insiste sin parar", async () => {
  const home = read("index.html");
  const source = home.match(/\(function pon\([\s\S]*?\n {4}\}\)\(\w+\);/)?.[0] ?? home.match(/\(function pon\(.*$/m)[0];
  const start = (end) => {
    const asked = [];
    let online;
    const later = (run, ms, ...args) => setTimeout(run, ms / 1000, ...args);
    const d = { createElement: () => ({ remove() {} }), body: { appendChild: (script) => (asked.push(script.src), end(script, asked.length)) } };
    new Function("d", "GUION", "l", "setTimeout", "clearTimeout", "addEventListener", "removeEventListener", source)(d, { en: "/p.js?v=1" }, "en", later, clearTimeout, (_, run) => (online = run), () => {});
    return { asked, online: () => online?.() };
  };
  const hung = start((script, times) => times === 2 && script.onload());
  await tick(250);
  assert.equal(hung.asked.length, 2, "se colgó y nadie la volvió a pedir");
  assert.notEqual(hung.asked[0], hung.asked[1], "con la misma dirección el navegador se engancha a la descarga colgada");
  const broken = start((script) => script.onerror());
  await tick(400);
  assert.equal(broken.asked.length, 8, "sigue pidiendo una página que no está");
  broken.online();
  assert.equal(broken.asked.length, 9, "volvió la red y no lo intentó");
});

test("la imagen fija de una escena solo se baja si alguien empieza a bajar antes de que la escena esté lista", async () => {
  for (const file of PAGES) {
    const code = read(file);
    const source = code.match(/^const FIJAS = \[[\s\S]*?^function adelanta\(\)[\s\S]*?^(?=const QUIETA)/m)?.[0];
    assert.ok(source, `${file}: no se encontró quién pide las imágenes fijas`);
    const isImage = (name) => name.endsWith(".webp");
    const visit = ({ ready = false, near = [], moved = false } = {}) => {
      const asked = [];
      const scene = { lista: ready };
      let scroll = () => {};
      const world = {
        RUTAS: {}, ON: () => true, rec: (name) => name, E: { vw: 400, vh: 800, rodo: moved ? 1 : 0 }, F: { ancha: false }, l: ready ? {} : null, ROBOT: scene, REDES: scene,
        ESCENAS: { edificio: scene, gpu: scene, samsam: scene, creditop: scene }, navigator: {}, espera: tick,
        libre: (run) => setTimeout(run, 0), carga: async (name) => asked.push(name),
        addEventListener: (_, run) => (scroll = run), cerca: (part) => (near.includes(part) ? Promise.resolve() : new Promise(() => {})),
        Image: class { set src(name) { asked.push(name); setTimeout(this.onload, 0); } }
      };
      new Function(...Object.keys(world), `${source}\nrespalda(); adelanta();`)(...Object.values(world));
      return { asked, scene, scroll: () => ((world.E.rodo = 1), scroll()) };
    };
    const scripts = 12;
    const images = 9;

    // Nadie se mueve: bajan las escenas y ninguna imagen. Al bajar con todo listo, tampoco.
    const still = visit();
    await until(() => still.asked.length === scripts, "los archivos de las escenas");
    await tick(30);
    assert.deepEqual(still.asked.filter(isImage), [], `${file}: bajó imágenes sin que nadie se moviera`);
    const done = visit({ ready: true, near: ["andes", "tienda", "robot", "tesis", "samsam", "creditop"] });
    await until(() => done.asked.length === scripts, "los archivos de las escenas");
    done.scroll();
    await tick(30);
    assert.deepEqual(done.asked.filter(isImage), [], `${file}: bajó imágenes de escenas que ya estaban listas`);

    // Alguien baja y las escenas no están: se piden las que quedaron pendientes.
    still.scroll();
    await until(() => still.asked.length === scripts + images, "las imágenes pendientes");

    // Alguien baja desde el comienzo: en la misma fila, cada imagen antes de su escena.
    const early = visit({ moved: true });
    await until(() => early.asked.length === scripts + images, "todo");
    assert.deepEqual(early.asked.slice(0, 5), ["edificio.webp", "edificio3d", "gpu.webp", "gpu3d", "robot-real.webp"], file);
    const files = readdirSync(join(OUT, "inicio"));
    for (const name of early.asked.filter(isImage)) assert.ok(files.includes(name), name);

    // La que está cerca se pide de una vez, y ninguna dos veces.
    const jump = visit({ near: ["samsam"] });
    await until(() => jump.asked.length === scripts + 1, "la de cerca");
    assert.deepEqual(jump.asked.filter(isImage), ["samsam.webp"], file);
    jump.scroll();
    await until(() => jump.asked.length === scripts + images, "las demás");
    assert.equal(new Set(jump.asked).size, scripts + images, file);
  }
});
