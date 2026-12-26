import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const source = readFileSync(new URL("../public/inicio/simbolo3d.js", import.meta.url), "utf8");

// Un WebGL de mentira que solo anota cuánta pantalla pide calcular cada dibujo.
function fakeSymbol(width, height) {
  const canvas = { clientWidth: width, clientHeight: height, width: 0, height: 0 };
  const asked = [];
  let scissor = null;
  let boxes = null;
  const calls = {
    getExtension: () => null,
    getProgramParameter: () => true,
    getUniformLocation: (_, name) => name,
    enable: (what) => what === "SCISSOR_TEST" && (scissor ??= [0, 0, canvas.width, canvas.height]),
    disable: (what) => what === "SCISSOR_TEST" && (scissor = null),
    scissor: (...area) => (scissor = area),
    uniform4fv: (_, data) => (boxes = [...data]),
    drawArrays: () => asked.push(scissor ? (scissor[2] * scissor[3]) / (canvas.width * canvas.height) : 1),
    drawArraysInstanced: (_mode, _first, _count, instances) => {
      // Cada caja ocupa, como mucho, el paralelogramo de cada par de sus ejes.
      const cross = (a, b) => 4 * Math.abs(a[0] * b[1] - a[1] * b[0]);
      let area = 0;
      for (let i = 0; i < instances * 8; i += 8) {
        const [, , ax, ay, bx, by, cx, cy] = boxes.slice(i, i + 8);
        area += cross([ax, ay], [bx, by]) + cross([ax, ay], [cx, cy]) + cross([bx, by], [cx, cy]);
      }
      asked.push(area / (width * height));
    }
  };
  const gl = new Proxy(calls, { get: (own, key) => own[key] ?? (/^[A-Z_0-9]+$/.test(key) ? key : () => ({})) });
  const create = new Function("devicePixelRatio", "requestAnimationFrame", "window", `${source}\nreturn Simbolo3D;`);
  return { symbol: create(2, () => 0, {})(canvas, { gl }), asked };
}

for (const [name, width, height] of [["computador", 1440, 900], ["celular", 390, 844]]) {
  test(`el símbolo no calcula la pantalla vacía que lo rodea (${name})`, async () => {
    const { symbol, asked } = fakeSymbol(width, height);
    assert.equal(await symbol.prepara(), true);
    for (const t of [0, 0.2, 0.45]) symbol.pinta({ t });
    assert.equal(asked.length, 3);
    for (const share of asked) assert.ok(share > 0.02 && share < 0.3, `pide calcular el ${Math.round(share * 100)} % de la pantalla`);
  });
}

test("el símbolo quieto no se repinta, salvo que otra escena haya usado el lienzo", async () => {
  const { symbol, asked } = fakeSymbol(1440, 900);
  await symbol.prepara();
  // Entre t = 0 y .06 la pieza no se mueve: es el mismo cuadro.
  for (const t of [0, 0.02, 0.04]) symbol.pinta({ t });
  assert.equal(asked.length, 1);
  symbol.olvida();
  symbol.pinta({ t: 0.04 });
  assert.equal(asked.length, 2);
});
