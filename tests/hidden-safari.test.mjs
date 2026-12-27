// Safari no tiene requestIdleCallback: las escenas descansan entre un paso y otro con temporizadores. En una pestaña oculta los frena a uno
// por segundo, y después a menos, así que decenas de pasos cortos no terminaban. Con la pestaña oculta ceden el paso con un mensaje.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

const SCENES = ["canaima3d", "edificio3d", "gpu3d", "robot3d", "redes3d", "samsam3d", "creditop3d"];
const read = (name) => readFileSync(join(process.env.OUT ?? "out", "inicio", `${name}.js`), "utf8");

// Safari de mentira: anota cada temporizador y entrega los mensajes en orden.
function safari(lang, { hidden, channel = true }) {
  const timers = [], tab = { hidden };
  const setTimeout = (f, ms = 0) => { timers.push({ f, ms }); return timers.length; };
  class MessageChannel { port1 = {}; port2 = { postMessage: () => setImmediate(() => this.port1.onmessage({})) }; }
  const window = { MessageChannel: channel ? MessageChannel : undefined };
  const code = read(`pagina.${lang}`), at = code.indexOf("window.ESCENAS_TIC = ");
  if (at > 0) new Function("window", "document", "setTimeout", "MessageChannel", code.slice(code.lastIndexOf("\n{", at), code.indexOf("\nconst ", at)))(window, tab, setTimeout, MessageChannel);
  return { window, timers, tab, setTimeout };
}

// La espera de una escena, tal como sale publicada.
function rest(name, { window, setTimeout }) {
  const code = read(name), start = code.search(/\n {2}(const descanso=\(\)=>|(async )?function descanso\(\))/), end = code.indexOf("\n  async function ", start + 10);
  assert.ok(start > 0 && end > start, name);
  const wait = code.match(/\n {2}const espera=\(\)=>new Promise[\s\S]+?\n {2}\}\);/)?.[0] ?? "";
  return new Function("window", "setTimeout", "performance", `let pausa=0,pausaHasta=0,murio=false,fijo=false;${name === "gpu3d" ? wait : ""}${code.slice(start, end)};return descanso`)(window, setTimeout, { now: () => 1000 })();
}

const soon = (p) => Promise.race([p.then(() => "listo"), new Promise((ok) => setTimeout(ok, 200, "sigue esperando"))]);

for (const name of SCENES) {
  test(`${name} · con la pestaña oculta en Safari no depende de un temporizador`, async () => {
    const tab = safari("en", { hidden: true });
    assert.equal(await soon(rest(name, tab)), "listo");
    assert.equal(tab.timers.length, 0);
  });

  test(`${name} · con la página a la vista descansa igual que siempre`, async () => {
    const tab = safari("en", { hidden: false }), done = rest(name, tab);
    assert.equal(tab.timers.length, 1);
    assert.ok(tab.timers[0].ms <= 14);
    tab.timers[0].f();
    assert.equal(await soon(done), "listo");
  });
}

for (const lang of ["en", "es"]) {
  test(`${lang} · los pasos salen en orden, y si no hay canal quedan los temporizadores`, async () => {
    const tab = safari(lang, { hidden: true }), seen = [];
    for (let i = 0; i < 5; i++) tab.window.ESCENAS_TIC(() => seen.push(i), 14);
    tab.tab.hidden = false;      // la miran con pasos en camino: no se pierde ninguno
    await new Promise((ok) => setTimeout(ok, 50));
    assert.deepEqual(seen, [0, 1, 2, 3, 4]);
    assert.equal(tab.timers.length, 0);
    const old = safari(lang, { hidden: true, channel: false });
    old.window.ESCENAS_TIC(() => {}, 14);
    assert.deepEqual(old.timers.map((t) => t.ms), [14]);
  });
}
