// Las escenas se bajan y se compilan a la vez, detrás de la portada y el edificio. Antes cada programa esperaba al anterior y cada
// escena a la anterior.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { runInNewContext } from "node:vm";

const OUT = process.env.OUT ?? "out";
const PAGES = ["inicio/pagina.en.js", "inicio/pagina.es.js"];
const read = (path) => readFileSync(join(OUT, path), "utf8");
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const until = async (done, what) => {
  for (let i = 0; i < 400; i++, await pause(5)) if (done()) return;
  assert.fail(`no pasó: ${what}`);
};

// ── La página: su arma() de verdad, con escenas de mentira que tardan lo que diga `prepare`. ──
function builder(file, prepare) {
  const code = read(file);
  const waits = code.slice(code.indexOf("const espera ="), code.indexOf("const ATASCO"));
  const build = code.match(/^let armaN = 0;[\s\S]*?\n}\n/m)[0];
  const started = [];
  const scene = (name) => () => ({ une() {}, prepara: () => (started.push(name), prepare(name)) });
  const entry = (name) => ({ parte: name, crea: scene(name), mod: null, lista: false, cayo: false, firma: "" });
  const hall = () => ({ mod: null, lista: false });
  const world = {
    window: {}, console: { info() {} }, performance, setTimeout, clearTimeout, addEventListener() {}, removeEventListener() {},
    $: () => ({ textContent: '{"v":"","t":"","e":""}' }), E: { v: -2, armado: false }, MESA: { g: null }, GL: {}, TOPE: {},
    lienzo: { getContext: () => ({}) }, SIM: hall(), INI: hall(), ROBOT: hall(), REDES: hall(), l: null,
    ESCENAS: Object.fromEntries(["edificio", "gpu", "samsam", "creditop"].map((name) => [name, entry(name)])),
    Simbolo3D: scene("simbolo"), Canaima3D: scene("canaima"), Lab3D: scene("lab"), Robot3D: scene("robot"), Redes3D: scene("redes"),
    ON: () => true, turno() {}, limpio: (_, run) => run(), remide() {}, adelanta() {},
    libre: (run) => setTimeout(run, 0), quieta: async () => {}, turnoDe: async () => {}, carga: async () => {},
    // Lo que otros cambios de esta serie agregan a arma(): aquí no hacen nada.
    respalda() {}, calienta() {}, sin3D() {}, creaLienzo: () => ({}),
  };
  const names = Object.keys(world);
  const arma = new Function(...names, `${waits}\n${build}\nreturn arma;`)(...names.map((name) => world[name]));
  const ready = () => Object.entries({ simbolo: world.SIM, canaima: world.INI, robot: world.ROBOT, redes: world.REDES, ...world.ESCENAS }).filter(([, one]) => one.lista && !one.cayo).map(([name]) => name).sort();
  return { arma, started, ready, world };
}
const ALL = ["canaima", "creditop", "edificio", "gpu", "redes", "robot", "samsam", "simbolo"];

test("la portada y el edificio van en orden; desde ahí una escena que tarda no detiene a las demás, y la página espera a todas", async () => {
  for (const file of PAGES) {
    const finish = {};
    const slow = (name) => new Promise((resolve) => (finish[name] = () => resolve(true)));
    const page = builder(file, (name) => (["canaima", "edificio", "gpu"].includes(name) ? slow(name) : Promise.resolve(true)));
    page.arma();
    await until(() => page.started.includes("canaima"), `${file}: empieza la portada`);
    await pause(20);
    assert.deepEqual([...page.started].sort(), ["canaima", "simbolo"], `${file}: la portada no comparte la tarjeta`);
    finish.canaima();
    await until(() => page.started.length > 2, `${file}: sigue la primera escena`);
    await pause(20);
    assert.deepEqual(page.started.slice(2), ["edificio"], `${file}: el edificio va primero y solo`);
    finish.edificio();
    await until(() => page.ready().length === ALL.length - 1, `${file}: las demás quedan listas mientras la tarjeta compila`);
    await pause(20);
    assert.equal(page.world.E.armado, false, `${file}: dio la página por lista sin una escena`);
    finish.gpu();
    await until(() => page.world.E.armado, `${file}: todo listo`);
    assert.deepEqual(page.ready(), ALL, file);
  }
});

test("una escena que falla se queda sola con su respaldo", async () => {
  for (const file of PAGES) {
    for (const broken of ["edificio", "robot", "creditop"]) {
      for (const fails of [async () => false, async () => { throw new Error("la tarjeta la rechazó"); }]) {
        const page = builder(file, (name) => (name === broken ? fails() : Promise.resolve(true)));
        page.arma();
        await until(() => page.world.E.armado, `${file}: la página termina aunque falle ${broken}`);
        assert.deepEqual(page.ready(), ALL.filter((name) => name !== broken), file);
      }
    }
  }
});

test("los archivos bajan de a cuatro, en el orden de la página", async () => {
  for (const file of PAGES) {
    const code = read(file).match(/^(?:const FIJAS = [\s\S]*?^)?let adelantado = false;[\s\S]*?^(?=const QUIETA)/m)[0];      // con la lista de imágenes fijas, si la página la tiene
    const asked = [];
    const arrivals = [];
    const ask = (name) => (asked.push(name), new Promise((resolve) => arrivals.push(resolve)));
    class Image { set src(name) { ask(name).then(() => this.onload()); } }
    const late = { mod: null, lista: false };
    const world = {
      RUTAS: {}, navigator: {}, E: { vw: 1000, vh: 600 }, Image, rec: (name) => name, carga: ask, espera: pause, libre: setImmediate, addEventListener() {},
      ON: () => true, cerca: () => new Promise(() => {}), ESCENAS: { edificio: late, gpu: late, samsam: late, creditop: late }, ROBOT: late, REDES: late, F: null, l: null,
    };
    const adelanta = new Function(...Object.keys(world), `${code}\nreturn adelanta;`)(...Object.values(world));
    adelanta();
    await pause(20);
    assert.equal(asked.length, 4, `${file}: pidió ${asked.length} a la vez`);
    assert.ok(asked.slice(0, 2).includes("edificio3d"), `${file}: el edificio va primero`);
    while (arrivals.length) { arrivals.shift()(); await pause(2); }
    assert.equal(new Set(asked).size, asked.length, `${file}: pidió algo dos veces`);
    for (const name of ["gpu3d", "robot3d", "redes3d", "samsam3d", "creditop3d", "apps"]) assert.ok(asked.includes(name), `${file}: faltó ${name}`);
  }
});

// ── Las escenas: la tarjeta no contesta que terminó, y aun así todos sus programas ya están pedidos. ──
function card() {
  const programs = [];
  let finished = false;
  let rejects = () => false;
  let made = 0;
  const onLost = [];
  const canvas = {
    style: {}, dataset: {}, clientWidth: 1200, clientHeight: 800, removeEventListener() {},
    addEventListener: (kind, run) => kind === "webglcontextlost" && onLost.push(run),
    getBoundingClientRect: () => ({ top: 0, left: 0, right: 1200, bottom: 800, width: 1200, height: 800 }),
  };
  const known = {
    canvas,
    getExtension: () => ({ COMPLETION_STATUS_KHR: "done" }),
    shaderSource: (shader, code) => (shader.code = code),
    attachShader: (program, shader) => (program.code = (program.code ?? "") + shader.code),
    linkProgram: (program) => programs.push(program),
    getProgramParameter: (program, what) => (what === "done" ? finished : what === "LINK_STATUS" ? !rejects(program.code) : 0),
    getAttachedShaders: () => [], getProgramInfoLog: () => "rechazado", getShaderInfoLog: () => "", isContextLost: () => false, getParameter: () => 4, getAttribLocation: () => 0,
  };
  const gl = new Proxy(known, { get: (target, name) => (name in target || typeof name === "symbol" ? target[name] : /^[A-Z]/.test(name) ? name : () => (/^create/.test(name) && made++, {})) });
  return { gl, canvas, programs, made: () => made, lose: () => onLost.splice(0).forEach((run) => run({ preventDefault() {} })), finish: (rejected = () => false) => ((rejects = rejected), (finished = true)) };
}

const model = { v: [0, 0, 0, 1, 0, 0, 0, 1, 0], t: [0, 1, 2], e: [0, 1], grupos: [{ k: "piso", piso: 1, t: [0, 3], e: [0, 2] }] };
const SCENES = [
  ["edificio3d.js", "Edificio3D", 7],
  ["gpu3d.js", "Gpu3D", 3],
  ["robot3d.js", "Robot3D", 5, { real: {}, nuestro: model, lab: model }],
  ["redes3d.js", "Redes3D", 7, { datos: model }],
  ["samsam3d.js", "Samsam3D", 3],
  ["creditop3d.js", "Creditop3D", 2],
];

function open([file, name, , options], warnings = []) {
  const fake = card();
  const page = {
    console: { ...console, warn: (...said) => warnings.push(said), error: (...said) => warnings.push(said) },
    performance, setTimeout, clearTimeout, atob, devicePixelRatio: 1, innerWidth: 1200, innerHeight: 800, addEventListener() {}, removeEventListener() {},
    requestAnimationFrame: () => 0, requestIdleCallback: (run) => setImmediate(run), matchMedia: () => ({ matches: false, addEventListener() {} }),
    document: { hidden: false, addEventListener() {}, createElement: () => ({ style: {}, getContext: () => ({}) }) },
    Image: class { decode() { return new Promise(() => {}); } }, // su imagen todavía no está
  };
  page.window = page;
  const scene = runInNewContext(`${read(join("inicio", file))};${name}`, page)(fake.canvas, { ...options, gl: fake.gl });
  return { ...fake, scene };
}

test("cada escena pide todos sus programas a la vez", async () => {
  for (const entry of SCENES) {
    const [file, , total] = entry;
    const { scene, programs, finish } = open(entry);
    scene.prepara();
    await pause(80);
    const asked = programs.length;
    finish(() => true); // que deje de preguntar
    assert.equal(asked, total, `${file}: pidió ${asked} de ${total} antes de que terminara el primero`);
  }
});

test("si la tarjeta rechaza un programa, la escena lo dice y no deja errores sueltos", async () => {
  const loose = [];
  const note = (error) => loose.push(error);
  process.on("unhandledRejection", note);
  // El edificio no está: con su imagen pendiente todavía no contesta. Se prueba en el navegador.
  for (const entry of SCENES.slice(1)) {
    const { scene, programs, finish } = open(entry);
    const answer = scene.prepara();
    await pause(80);
    const last = programs.at(-1).code;
    finish((code) => code === last);
    assert.equal(await answer, false, `${entry[0]}: se dio por lista`);
  }
  await pause(20);
  process.off("unhandledRejection", note);
  assert.deepEqual(loose, []);
});

test("si el contexto se pierde a mitad, la escena vieja no sigue armándose encima del nuevo", async () => {
  // El edificio espera su imagen, que aquí no llega: también se prueba en el navegador.
  for (const entry of [["canaima3d.js", "Canaima3D", 3, { transparente: true }], ...SCENES.slice(1)]) {
    const { scene, made, lose, finish } = open(entry);
    const answer = scene.prepara();
    await pause(80);
    lose();
    const before = made();
    finish(() => false); // el contexto volvió y contesta que todo está bien
    assert.equal(await Promise.race([answer, pause(1500)]), false, `${entry[0]}: siguió como si nada`);
    await pause(60);
    assert.equal(made(), before, `${entry[0]}: creó ${made() - before} cosas en el contexto nuevo`);
  }
});
