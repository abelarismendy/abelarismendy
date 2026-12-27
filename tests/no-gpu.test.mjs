// Sin tarjeta gráfica (la aceleración apagada en el navegador) el procesador dibuja todo. La página usa un lienzo sin suavizado para
// moverse y, al parar, dibuja la escena más grande de lo que se ve. Con tarjeta nada cambia. Uso: yarn build && yarn test
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

const OUT = process.env.OUT ?? "out";
const read = (name) => readFileSync(join(OUT, "inicio", name), "utf8");

// El pedido del lienzo, tal como está en la página, contra un navegador que avisa (o no) que irá lento.
function openCanvas(file, { slow }) {
  const code = read(file);
  const start = code.indexOf("const GL = {");
  const maker = code.slice(start, code.indexOf("\n", code.indexOf("const creaLienzo")));
  const asked = [];
  let context = null;
  const lienzo = { getContext: (_, options) => { asked.push({ ...options }); return (context ??= slow && options.failIfMajorPerformanceCaveat ? null : { options: { ...options } }); } };
  const window = {};
  const page = new Function("lienzo", "window", `${maker}; return { GL, creaLienzo, MOVIDO };`)(lienzo, window);
  return { ...page, asked, window };
}

for (const file of ["pagina.en.js", "pagina.es.js"]) {
  test(`${file}: con tarjeta gráfica el lienzo es el de siempre`, () => {
    const page = openCanvas(file, { slow: false });
    const gl = page.creaLienzo();
    assert.equal(gl.options.antialias, true);
    assert.equal(page.asked.length, 1, "no se pide dos veces");
    assert.equal(page.GL.antialias, true);
    assert.ok(!page.window.ESCENAS_NITIDO, "las escenas deciden solas su resolución");
  });

  test(`${file}: sin tarjeta gráfica el lienzo no suaviza bordes, y sigue así si se vuelve a pedir`, () => {
    const page = openCanvas(file, { slow: true });
    assert.equal(page.creaLienzo().options.antialias, false);
    assert.equal(page.creaLienzo().options.antialias, false);
    assert.equal(page.GL.antialias, false);
    assert.equal(page.window.ESCENAS_NITIDO, page.MOVIDO);
  });
}

// La luz mide 1900 × 1300. Movida en fracciones de píxel, el procesador la recalcula entera en cada cuadro; en enteros, la copia.
test("la luz se mueve en píxeles enteros de la pantalla", () => {
  for (const file of ["pagina.en.js", "pagina.es.js"]) {
    const line = read(file).match(/const px = [^\n]*?, tr = `translate[^\n]*/)?.[0];
    assert.ok(line, `${file}: la luz se mueve sin redondear`);
    for (const devicePixelRatio of [1, 1.25, 1.5, 2, 3]) {
      const move = new Function("devicePixelRatio", "L", "rec", `${line} return tr;`);
      for (const L of [[0.3, 7.49], [812.37, -44.51], [1500.05, 300.95]]) {
        const [x, y] = move(devicePixelRatio, L, 1).match(/-?[\d.]+/g).map(Number);
        for (const [moved, asked] of [[x, L[0]], [y, L[1]]]) {
          assert.ok(Math.abs(moved * devicePixelRatio - Math.round(moved * devicePixelRatio)) < 0.01, `${moved} px a ${devicePixelRatio}`);
          assert.ok(Math.abs(moved - asked) <= 0.51, "se corre más de medio píxel");
        }
      }
    }
  }
});

// Hay equipos con tarjeta donde el navegador tampoco suaviza bordes. Ahí la página no dibuja «en reposo» aparte, así que la sala de redes
// tiene que leer todas las muestras siempre: si se guiara solo por el suavizado, las sombras quedarían incompletas también quieta.
test("la sala de redes solo ahorra muestras mientras se mueve sin tarjeta", () => {
  const code = read("redes3d.js").match(/'salto'\),([^;]+)\);/)?.[1];
  assert.ok(code, "no se encuentra cuántas muestras lee");
  const step = (ESCENAS_NITIDO) => new Function("window", `return ${code};`)({ ESCENAS_NITIDO });
  assert.equal(step(0.68), 3, "sin tarjeta, en movimiento");
  assert.equal(step(1.5), 1, "sin tarjeta, al parar");
  assert.equal(step(undefined), 1, "con tarjeta y sin suavizado");
  assert.equal(step(0), 1, "con tarjeta y sin suavizado");
  assert.equal(step(1), 1, "con tarjeta lenta, al parar");
});
