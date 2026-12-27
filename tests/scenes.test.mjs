import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import vm from "node:vm";

const OUT = process.env.OUT ?? "out";
const WIDTH = 600;
const HEIGHT = 400;
const SCREEN = WIDTH * HEIGHT;

// Un WebGL de mentira: no pinta, pero anota cada llamada, con la textura y el destino que estén puestos.
function fakeContext(canvas) {
  const calls = [];
  const constants = new Map();
  const state = { framebuffer: null, texture: null };
  const answers = {
    getExtension: () => null,
    getProgramParameter: () => true,
    getShaderParameter: () => true,
    getProgramInfoLog: () => "",
    checkFramebufferStatus: () => gl.FRAMEBUFFER_COMPLETE,
    getError: () => 0,
    getAttribLocation: () => 0,
    isContextLost: () => false,
    getParameter: () => 4096,
    bindTexture: (_, texture) => (state.texture = texture),
    bindFramebuffer: (_, target) => (state.framebuffer = target),
  };
  const gl = new Proxy({ canvas }, {
    get(target, name) {
      if (name in target || typeof name === "symbol") return target[name];
      if (/^[A-Z][A-Z0-9_]+$/.test(name)) {
        if (!constants.has(name)) constants.set(name, name.startsWith("TEXTURE") && /\d$/.test(name) ? 10000 + Number(name.slice(7)) : constants.size + 20000);
        return constants.get(name);
      }
      return (...args) => {
        calls.push({ name, args, texture: state.texture, onScreen: !state.framebuffer });
        return name in answers ? answers[name](...args) : name.startsWith("create") ? { name } : undefined;
      };
    },
  });
  return { gl, calls };
}

function openScenes() {
  const canvas = {
    clientWidth: WIDTH, clientHeight: HEIGHT, width: WIDTH, height: HEIGHT, style: { background: "" }, dataset: {},
    listeners: {},
    addEventListener(type, listener) { (this.listeners[type] ??= []).push(listener); },
    removeEventListener() {},
    getBoundingClientRect: () => ({ width: WIDTH, height: HEIGHT, top: 0, bottom: HEIGHT, left: 0, right: WIDTH }),
  };
  const { gl, calls } = fakeContext(canvas);
  canvas.getContext = () => gl;
  const window = {
    addEventListener() {}, removeEventListener() {}, devicePixelRatio: 1, innerWidth: WIDTH, innerHeight: HEIGHT,
    requestAnimationFrame: () => 0, requestIdleCallback: (run) => setImmediate(run), setTimeout, clearTimeout, performance, console,
    document: { hidden: false, addEventListener() {} },
    atob,
  };
  window.window = window;
  const page = vm.createContext(window);
  for (const name of ["datos-colivri", "datos-redes", "datos-real", "datos-nuestro", "lab3d", "robot3d", "redes3d"])
    vm.runInContext(readFileSync(join(OUT, "inicio", `${name}.js`), "utf8"), page, { filename: `${name}.js` });
  const scenes = vm.runInContext("({ Robot3D, Redes3D, Lab3D })", page);
  const data = window.DATOS;
  // La página recibe estos tres en base64.
  for (const key of ["v", "t", "e"]) {
    const packed = data["m-redes"][key];
    if (typeof packed === "string") data["m-redes"][key] = new Int16Array(Uint8Array.from(Buffer.from(packed, "base64")).buffer);
  }
  return { canvas, gl, calls, data, ...scenes };
}

async function openRooms() {
  const scenes = openScenes();
  const { canvas, gl, Robot3D, Redes3D, data, calls } = scenes;
  const openRobot = () => Robot3D(canvas, { real: data["m-real"], nuestro: data["m-nuestro"], lab: data["m-colivri"], transparente: true, gl });
  const robot = openRobot();
  const redes = Redes3D(canvas, { datos: data["m-redes"], transparente: true, gl });
  assert.ok(await robot.prepara(), "el Pepper no se armó");
  assert.ok(await redes.prepara(), "el cuarto de redes no se armó");
  const frame = (scene, t) => {
    calls.length = 0;
    scene.pinta({ t });
    assert.ok(calls.some(({ name }) => name.startsWith("draw")), `t=${t}: no pintó nada`);
    return [...calls];
  };
  return { ...scenes, openRobot, robot, redes, frame };
}

// Cuántas pantallas se copian en un cuadro. `copyTexSubImage2D` recibe el ancho y el alto de último.
const copied = (calls) => calls.filter(({ name }) => name === "copyTexSubImage2D").reduce((sum, { args }) => sum + args.at(-2) * args.at(-1), 0) / SCREEN;

test("el Pepper quieto se pinta sin copiar la pantalla", async () => {
  const { robot, frame } = await openRooms();
  frame(robot, 0.1);
  assert.equal(copied(frame(robot, 0.12)), 0);
});

test("los cambios del Pepper y del cuarto de redes solo copian la parte que se funde", async () => {
  const { robot, redes, frame } = await openRooms();
  for (const t of [0.35, 0.45, 0.55]) {
    const screens = copied(frame(robot, t));
    assert.ok(screens > 0 && screens < 1, `Pepper t=${t}: ${screens.toFixed(2)} pantallas copiadas`);
  }
  for (const t of [0.4, 0.5, 0.6, 0.7]) {
    const screens = copied(frame(redes, t));
    assert.ok(screens > 0 && screens < 1.6, `redes t=${t}: ${screens.toFixed(2)} pantallas copiadas`);
  }
});

test("la sombra del cuarto de redes no se rehace si la luz solo sube", async () => {
  const { redes, frame } = await openRooms();
  frame(redes, 0.4);
  const outside = frame(redes, 0.5).filter(({ name, onScreen }) => name.startsWith("draw") && !onScreen);
  assert.equal(outside.length, 0);
});

test("el Pepper y el cuarto de redes comparten las copias de la pantalla, también al recuperar el contexto", async () => {
  const { openRobot, robot, redes, frame, canvas } = await openRooms();
  const reserved = (calls) => calls.filter(({ name, args }) => name === "texImage2D" && args[3] === WIDTH && args[4] === HEIGHT).map(({ texture }) => texture);
  const before = new Set([...reserved(frame(robot, 0.1)), ...reserved(frame(redes, 0.5))]);
  assert.equal(before.size, 3, "cada escena reserva sus propias copias de la pantalla");
  assert.equal(reserved(frame(robot, 0.45)).length + reserved(frame(redes, 0.5)).length, 0, "volver a una escena reserva memoria otra vez");

  for (const listener of canvas.listeners.webglcontextlost ?? []) listener({ preventDefault() {} });
  const again = openRobot();
  assert.ok(await again.prepara());
  const after = reserved(frame(again, 0.1));
  assert.ok(after.length > 0 && after.every((texture) => !before.has(texture)), "usa las texturas del contexto que se perdió");
});

test("el laboratorio deja que la tarjeta se salte lo tapado y no frena la página al armarse", () => {
  const { Lab3D, canvas, data, calls } = openScenes();
  assert.ok(Lab3D(canvas, [data["m-redes"], data["m-colivri"]]));
  const shaders = calls.filter(({ name }) => name === "shaderSource").map(({ args }) => args[1]);
  assert.ok(shaders.length >= 4);
  for (const shader of shaders) assert.doesNotMatch(shader, /\bdiscard\b/);
  assert.equal(calls.filter(({ name }) => name === "getAttribLocation").length, 0);
});

// Sus muebles se tapan unos a otros y el color de cada punto lee doce veces la sombra: primero qué queda delante, después el color.
test("el cuarto de redes colorea cada punto una sola vez", async () => {
  const { redes, frame } = await openRooms();
  for (const t of [0.2, 0.5]) {
    let color = true;
    const passes = [];
    for (const { name, args, onScreen } of frame(redes, t)) {
      if (name === "colorMask") color = args[0];
      else if (name === "clear" && onScreen) passes.push({ order: "", depth: 0, color: 0 });
      else if (name === "drawElements" && onScreen) {
        const pass = passes.at(-1);
        pass.order += color ? "c" : "d";
        pass[color ? "color" : "depth"] += args[1];
      }
    }
    const rooms = passes.filter(({ order }) => order);
    assert.equal(rooms.length, 2, `t=${t}: el reflejo y el cuarto`);
    for (const pass of rooms) {
      assert.match(pass.order, /^d+c+$/, `t=${t}: el color va después de saber qué queda delante`);
      assert.equal(pass.depth, pass.color, `t=${t}: las dos pasadas llevan las mismas piezas`);
    }
    assert.ok(color, "el siguiente que dibuje se queda sin color");
  }
});
