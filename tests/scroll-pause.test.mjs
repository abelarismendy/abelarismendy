// Mientras alguien baja, cada escena deja pasar dos cuadros entre un paso de su preparación y el siguiente. Miraba el reloj antes de
// dormir 131 ms, no después, y esos dos cuadros eran ocho: quien bajaba seguido llegaba antes que la escena.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

const SCENES = ["edificio3d", "gpu3d", "robot3d", "redes3d", "samsam3d", "creditop3d"];

// La espera de cada escena, tal como sale publicada, con un reloj de mentira.
function rest(name, { scrolling, idle }) {
  const code = readFileSync(join(process.env.OUT ?? "out", "inicio", `${name}.js`), "utf8");
  const start = code.search(/\n {2}(const descanso=\(\)=>|(async )?function descanso\(\))/), end = code.indexOf("\n  async function ", start + 10);
  assert.ok(start > 0 && end > start, name);
  const touch = code.match(/\n {2}(?:const (?:desplaza|mueve)=\(\)=>|function (?:desplaza|scroll)\(\))(\{pausa(?:Hasta)?=performance\.now\(\)\+\d+\})/)?.[1];
  assert.ok(touch, `${name}: no se encontró lo que hace al desplazarse`);
  const wait = code.match(/\n {2}const espera=\(\)=>new Promise[\s\S]+?\n {2}\}\);/)?.[0] ?? "";
  let now = 0;
  const timers = [];
  const later = (f, ms = 0) => { timers.push({ f, at: now + ms }); };
  const scope = { performance: { now: () => now }, setTimeout: later, window: idle ? { requestIdleCallback: (f) => later(f, 4) } : {}, requestIdleCallback: (f) => later(f, 4) };
  const { descanso, move } = new Function(...Object.keys(scope), `let pausa=0,pausaHasta=0,murio=false,fijo=false;${name === "gpu3d" ? wait : ""}${code.slice(start, end)};return {descanso,move(){${touch}}}`)(...Object.values(scope));
  return (async () => {
    now = 1000;
    if (scrolling) move();
    let done = null;
    descanso().then(() => { done = now; });
    for (; done === null && now < 3000; now++) {
      if (scrolling && now % 16 === 0) move();      // un aviso de desplazamiento por cuadro
      for (const t of timers.filter((x) => x.at <= now)) { timers.splice(timers.indexOf(t), 1); t.f(); }
      await new Promise(setImmediate);
      if (done !== null) break;
    }
    assert.notEqual(done, null, `${name}: no volvió`);
    return done - 1000;
  })();
}

for (const name of SCENES) {
  test(`${name} · al bajar espera dos cuadros entre pasos, no ocho`, async () => {
    for (const idle of [true, false]) {      // sin requestIdleCallback, como Safari
      const waited = await rest(name, { scrolling: true, idle });
      assert.ok(waited >= 34, `esperó ${waited} ms: ya no le deja sitio al desplazamiento`);
      assert.ok(waited <= 60, `esperó ${waited} ms`);
    }
  });
}

test("con la página quieta ninguna escena espera", async () => {
  for (const name of SCENES) for (const idle of [true, false]) assert.ok((await rest(name, { scrolling: false, idle })) <= 20, name);
});
