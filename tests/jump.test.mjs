import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import vm from "node:vm";

for (const lang of ["en", "es"]) {
  const file = join(process.env.OUT ?? "out", "inicio", "pagina." + lang + ".js");
  const code = readFileSync(file, "utf8");
  const start = code.indexOf("E.t = ahora;", code.indexOf("function cuadro(ahora)"));
  const move = new vm.Script(code.slice(start, code.indexOf("for (const o of sueltos)", start)));
  const frame = (E, scrollY, dt, sharp = 0) => {
    let moving = 0;
    move.runInNewContext({ E, scrollY, dt, ahora: dt, quieto: false, sueltos: [], window: { ESCENAS_NITIDO: sharp }, enMarcha: () => { moving++; } });
    return moving;
  };

  test(lang + " · al saltar varias pantallas, la escena llega con el texto", () => {
    const E = { vh: 800, uno: true, y: 0, ys: 0 };
    for (const y of [12000, 1000, 3401, 1000]) {
      frame(E, y, 16);
      assert.equal(E.ys, y);
    }
  });

  test(lang + " · sin tarjeta gráfica, tras un salto se dibuja primero rápido y después nítido", () => {
    const E = { vh: 800, uno: true, y: 0, ys: 0 };
    assert.equal(frame(E, 12000, 16, 1.5), 1, "el primer dibujo salió con la resolución de reposo");
    assert.equal(frame(E, 12000, 16, 1.5), 0, "quieta no tiene por qué bajar la resolución");
  });

  test(lang + " · el scroll continuo conserva el suavizado aunque el dibujo se atrase", () => {
    for (const dt of [1000 / 60, 1000 / 30]) {
      const E = { vh: 800, uno: true, y: 0, ys: 0 };
      let expected = 0;
      for (const y of [50, 850, 3250, 5650, 8050, 8050, 6200, 3800]) {
        expected += (y - expected) * (1 - Math.exp(-dt / 95));
        frame(E, y, dt);
        assert.equal(E.ys, expected);
      }
    }
  });
}
