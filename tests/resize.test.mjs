// El navegador ajusta el scroll al girar. Perseguir los píxeles del formato anterior muestra escenas ajenas.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import vm from "node:vm";

for (const lang of ["en", "es"]) {
  const file = join(process.env.OUT ?? "out", "inicio", "pagina." + lang + ".js");
  const code = readFileSync(file, "utf8");
  const start = code.indexOf("function mide() {");
  const measure = code.slice(start, code.indexOf("const vw = E.vw", start)) + "}";
  const move = code.slice(code.indexOf("const y = E.y = scrollY"), code.indexOf("for (const o of sueltos)"));
  test(lang + " · al girar, la escena sigue al texto en el primer cuadro", () => {
    for (const [w, h] of [[844, 390], [390, 640], [480, 844], [390, 844]]) {
      const E = { vw: 390, vh: 844, medir: true, uno: true, y: 8114, ys: 8114 };
      let moving = 0;
      vm.runInNewContext(measure + "\n" + move, {
        E, raiz: { clientWidth: w }, escena: { clientHeight: h }, scrollY: 3793, quieto: false, dt: 16, sueltos: [], window: { ESCENAS_NITIDO: 1.5 }, enMarcha: () => { moving++; },
      });
      assert.equal(moving, 1, "sin tarjeta gráfica, el primer dibujo salió con la resolución de reposo");
      if (w === 390 && h === 844) assert.ok(E.ys > 3793 && E.ys < 8114);
      else assert.equal(E.ys, 3793);
    }
  });
}
