// El portátil de la portada se pinta directo en la tarjeta: ningún cuadro debe subirle una imagen (eran 10 MB por cuadro).
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { runInNewContext } from "node:vm";

const source = readFileSync("public/inicio/canaima3d.js", "utf8");

// Una tarjeta de mentira: cuenta las llamadas y acepta todo, salvo los programas que `rejects` reconozca.
function fakePage(rejects = () => false) {
  const calls = {};
  let linked = true;
  const answers = { getShaderParameter: true, getParameter: 4, isContextLost: false };
  const recorder = (extra) =>
    new Proxy(extra, {
      get: (target, key) => {
        if (key in target) return target[key];
        if (/^[A-Z]/.test(key)) return key;
        return () => {
          calls[key] = (calls[key] ?? 0) + 1;
          return answers[key] ?? {};
        };
      }
    });
  const context2d = recorder({
    measureText: (text) => ({ width: text.length * 13.8 }),
    createLinearGradient: () => ({ addColorStop() {} }),
    createRadialGradient: () => ({ addColorStop() {} })
  });
  const canvas = {
    addEventListener() {},
    style: {},
    clientWidth: 1440,
    clientHeight: 900,
    getBoundingClientRect: () => ({ top: 0, left: 0, right: 1440, bottom: 900, width: 1440, height: 900 })
  };
  const gl = recorder({
    canvas,
    createProgram: () => ({ works: true }),
    getExtension: () => null,
    getProgramParameter: (program) => program.works,
    linkProgram: (program) => {
      program.works = linked;
      linked = true;
    },
    shaderSource: (_, code) => {
      if (rejects(code)) linked = false;
    }
  });
  const page = {
    console,
    devicePixelRatio: 2,
    document: { hidden: false, createElement: () => ({ getContext: () => context2d }) },
    innerHeight: 900,
    innerWidth: 1440,
    Path2D: class {},
    performance,
    requestAnimationFrame() {},
    setTimeout
  };
  page.window = page;
  return { calls, canvas, gl, page };
}

const load = (page) => runInNewContext(`${source};Canaima3D`, page);
const uploads = (calls) => (calls.texImage2D ?? 0) + (calls.texSubImage2D ?? 0);

test("el portátil no sube ninguna imagen al moverse", async () => {
  const { calls, canvas, gl, page } = fakePage();
  const laptop = load(page)(canvas, { gl });
  assert.equal(await laptop.prepara(), true);
  laptop.pinta({ t: 0 });

  for (const key of Object.keys(calls)) delete calls[key];
  for (let i = 1; i <= 20; i++) laptop.pinta({ t: i / 21 });

  const draws = (calls.drawArrays ?? 0) + (calls.drawArraysInstanced ?? 0);
  assert.ok(draws >= 20, "debe pintar en cada cuadro");
  assert.equal(uploads(calls), 0);
});

test("si la tarjeta rechaza el programa, el portátil sigue saliendo por el lienzo 2D", async () => {
  const { calls, canvas, gl, page } = fakePage((code) => code.includes("sampler2D paleta,letras"));
  page.console = { ...console, warn() {} };
  const laptop = load(page)(canvas, { gl });
  assert.equal(await laptop.prepara(), true);

  for (const key of Object.keys(calls)) delete calls[key];
  laptop.pinta({ t: 0.5 });
  assert.equal(uploads(calls), 1);
  assert.ok(calls.drawArrays >= 1);
});
