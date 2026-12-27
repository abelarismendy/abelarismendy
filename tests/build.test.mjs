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
function builder(file, { load = async () => {}, ready = {}, near = async () => {}, saveData = false, far = [] } = {}) {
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
    E: { v: -2, armado: false }, MESA: { g: null }, GL: {}, TOPE: {}, lienzo: { getContext: () => ({}) },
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
  const files = readdirSync(join(OUT, "inicio")).filter((file) => file.endsWith(".js") && read(join("inicio", file)).includes("COMPLETION_STATUS_KHR") && file !== "lab3d.js");
  assert.ok(files.length >= 8, `solo ${files.length} escenas esperan a la tarjeta`);
  for (const file of files) {
    const wait = read(join("inicio", file)).match(/do ?\{?await descanso\(\);?\}? ?while\([^;]*COMPLETION_STATUS_KHR.*?\);|while\([^;]*COMPLETION_STATUS_KHR.*?\)await new Promise\(.*?\)\);/)?.[0];
    assert.ok(wait, `${file}: no se encontró su espera`);
    // Un programa de antes de la pérdida ya no es de este contexto: preguntar por él contesta null.
    const run = (answers) => {
      let asked = 0;
      const gl = { getProgramParameter: () => (asked < answers.length ? answers[asked++] : (asked++, answers.at(-1))) };
      const ext = { COMPLETION_STATUS_KHR: 1 };
      const done = new Function("gl", "ext", "paralelo", "p", "id", "descanso", `return (async () => { ${wait} return true; })();`)(gl, ext, ext, {}, {}, tick);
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
