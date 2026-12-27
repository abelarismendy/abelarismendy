// Un equipo que no puede con el laboratorio lo retira para no trabarse. En su lugar debe verse la foto, no un hueco negro.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

// Las líneas que eligen la foto, tal como salieron publicadas. Devuelve la foto elegida en una hora de la página.
function photo(lang, { v, pas = -1, retired = true, wide = true, arming = false }) {
  const code = readFileSync(join(process.env.OUT ?? "out", "inicio", `pagina.${lang}.js`), "utf8");
  const start = code.indexOf("E.resLab = false;"), end = code.indexOf("if (fija !== E.fija)", start);
  assert.ok(start > 0 && end > start);
  const E = { fijo: retired, pas, sam: -1 };
  const scope = {
    E, v, F: { ancha: wide }, act: null, l: arming ? null : {}, anima: () => true, rec: (name) => name, VERTICAL: "redes-vertical.webp", W1: 4.62,
    REDES: { mod: {}, lista: true }, ESCENAS: { edificio: { mod: {}, lista: true } }, pasA: () => 0.23, pasB: () => 0.77,
  };
  const fija = new Function(...Object.keys(scope), `let fija = ''; ${code.slice(start, end)} return fija;`)(...Object.values(scope));
  return { file: fija.match(/[\w-]+\.webp/)?.[0] ?? "", arming: E.resLab };
}

for (const lang of ["en", "es"]) {
  test(`${lang} · con el laboratorio retirado se ve su foto, también al empezar a salir`, () => {
    for (const [at, wide, file] of [
      [{ v: 5.62 }, true, "colivri.webp"], [{ v: 5.8 }, true, "colivri.webp"], [{ v: 5.8 }, false, "colivri-celular.webp"],
      [{ v: 5.8, pas: 0 }, true, "colivri.webp"], [{ v: 5.9, pas: 0 }, true, "colivri.webp"],      // el borde exacto del pasillo
      [{ v: 5.85, pas: 0.1 }, true, "colivri.webp"], [{ v: 5.95, pas: 0.2 }, false, "colivri-celular.webp"],
    ]) assert.equal(photo(lang, { ...at, wide }).file, file, JSON.stringify(at));
  });

  test(`${lang} · retirarlo no toca el robot, el edificio ni la sala de redes, que siguen en 3D`, () => {
    for (const at of [{ v: 5.5 }, { v: 5.5, pas: 0 }, { v: 5.9, pas: 0.23 }, { v: 5.95, pas: 0.5 }, { v: 6, pas: 0.9 }, { v: 5.9, pas: 1 }, { v: 6.3, pas: 1 }, { v: 6.3 }]) {
      assert.deepEqual(photo(lang, at), { file: "", arming: false }, JSON.stringify(at));
    }
  });

  test(`${lang} · en un equipo normal nada cambia: la foto solo mientras se arma`, () => {
    for (const at of [{ v: 5.7 }, { v: 5.85, pas: 0.1 }, { v: 6.3 }]) assert.equal(photo(lang, { ...at, retired: false }).file, "");
    assert.deepEqual(photo(lang, { v: 5.7, retired: false, arming: true }), { file: "colivri.webp", arming: true });
  });
}
