// Quien abre el sitio en una pestaña de fondo lo mira después. En una pestaña oculta no hay cuadros de animación: esperar uno dejaba
// el 3D sin empezar hasta que la persona llegaba.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

// La espera que hay antes de armar, tal como sale publicada, con un reloj de mentira. En una pestaña oculta no corren los cuadros.
function page(lang, { hidden, idle = true, painted = false }) {
  const code = readFileSync(join(process.env.OUT ?? "out", "inicio", `pagina.${lang}.js`), "utf8");
  const start = code.indexOf("const alPintar = "), end = code.indexOf("const LADO = ", start);
  assert.ok(start > 0 && end > start);
  let now = 0, paint;
  const moved = [];
  const timers = [], frames = [];
  const scope = {
    document: { get hidden() { return hidden; }, addEventListener: (name, f) => { if (name === "visibilitychange") moved.push(f); } },
    window: { requestIdleCallback: idle ? () => {} : undefined, PerformanceObserver: Object.assign(class { constructor(f) { paint = f; } observe() { if (painted) f(); } disconnect() {} }, { supportedEntryTypes: ["paint"] }) },
    performance: { getEntriesByName: () => (painted ? [{}] : []) },
    setTimeout: (f, ms = 0) => { timers.push({ f, at: now + ms }); },
    requestAnimationFrame: (f) => { if (!hidden) frames.push(f); },
  };
  let armed = null;
  scope.window.window = scope.window;
  new Function(...Object.keys(scope), `const PerformanceObserver = window.PerformanceObserver; ${code.slice(start, end)}; return alPintar;`)(...Object.values(scope))(() => { assert.equal(armed, null, "armó dos veces"); armed = now; });
  return {
    armed: () => armed,
    run(ms) { for (const until = now + ms; now <= until; now++) { if (now % 16 === 0) frames.splice(0).forEach((f) => f()); for (const t of timers.filter((x) => x.at <= now)) { timers.splice(timers.indexOf(t), 1); t.f(); } } },
    paint() { painted = true; paint(); },
    hide() { hidden = true; frames.length = 0; moved.splice(0).forEach((f) => f()); },
  };
}

for (const lang of ["en", "es"]) {
  test(`${lang} · en una pestaña de fondo el 3D se arma sin esperar a que la miren`, () => {
    for (const idle of [true, false]) {      // sin requestIdleCallback, como Safari
      const tab = page(lang, { hidden: true, idle });
      tab.run(10_000);
      assert.ok(tab.armed() !== null && tab.armed() < 100, "nada empezó en diez segundos");
    }
  });

  test(`${lang} · si la esconden antes de que se vea el texto, tampoco espera a que vuelvan`, () => {
    for (const idle of [true, false]) {
      const tab = page(lang, { hidden: false, idle });
      tab.run(10);
      tab.hide();
      tab.run(10_000);
      assert.ok(tab.armed() !== null && tab.armed() < 100, "nada empezó en diez segundos");
    }
  });

  test(`${lang} · con la página a la vista, el texto sigue saliendo antes que el 3D`, () => {
    const tab = page(lang, { hidden: false });
    tab.run(500);
    assert.equal(tab.armed(), null, "armó antes de que el texto se viera");
    tab.paint();
    tab.run(20);
    assert.ok(tab.armed() >= 500);
    const safari = page(lang, { hidden: false, idle: false });
    safari.run(10);
    assert.equal(safari.armed(), null);
    safari.run(60);
    assert.ok(safari.armed() !== null);
  });
}

// El edificio entero, con un WebGL y una página de mentira: `prepara()` responde `true` solo si llegó hasta el final.
function building({ hidden, decodes, usable = true }) {
  const code = readFileSync(join(process.env.OUT ?? "out", "inicio", "edificio3d.js"), "utf8");
  const gl = new Proxy({}, { get: (_, k) => (k === "canvas" ? stage : k === "isContextLost" ? () => false : typeof k === "string" && /^[A-Z_0-9]+$/.test(k) ? k.length : () => ({})) });
  const canvas = () => ({ style: {}, addEventListener() {}, getContext: () => ({ drawImage() {}, getImageData: (x, y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }) }) });
  const stage = canvas(), asked = [], answers = [];
  class Image {
    naturalWidth = 0; naturalHeight = 0; complete = false;
    set src(_) { setTimeout(() => { Object.assign(this, { naturalWidth: 1390, naturalHeight: 804, complete: true }); this.onload?.(); }, 1); }
    decode() { asked.push(this); return decodes ? new Promise((ok) => setTimeout(ok, 5)) : new Promise((ok) => answers.push(ok)); }
  }
  const scope = {
    document: { hidden, createElement: canvas, addEventListener() {} },
    window: { addEventListener() {}, removeEventListener() {} },
    matchMedia: () => ({ matches: false, addEventListener() {} }), addEventListener() {}, removeEventListener() {}, getComputedStyle: () => ({}),
    Image, createImageBitmap: async (im) => { if (!im.complete || (!usable && !answers.shown)) throw new Error("todavía no se deja usar"); return { close() {} }; },
    setTimeout: (f, ms) => setTimeout(f, Math.min(ms ?? 0, 1)), console: { warn(...x) { failed.push(x.join(" ")); } },
  };
  const failed = [];
  const Building = new Function(...Object.keys(scope), `${code}\nreturn Edificio3D;`)(...Object.values(scope));
  const ready = Building(stage, { gl }).prepara();
  return { asked, failed, look() { answers.shown = true; answers.splice(0).forEach((ok) => ok()); }, ready: (ms) => Promise.race([ready, new Promise((ok) => setTimeout(ok, ms, "sigue esperando"))]) };
}

test("en una pestaña oculta el edificio queda listo aunque Chrome no conteste a decode()", async () => {
  // Las demás escenas esperan al edificio.
  const tab = building({ hidden: true, decodes: false });
  assert.equal(await tab.ready(3000), true, tab.failed.join());
});

test("si la imagen todavía no se deja usar, el edificio espera como siempre y termina al mirar la pestaña", async () => {
  const tab = building({ hidden: true, decodes: false, usable: false });
  assert.equal(await tab.ready(150), "sigue esperando", tab.failed.join());
  for (let i = 0; i < 20; i++) { tab.look(); await new Promise((ok) => setTimeout(ok, 20)); }
  assert.equal(await tab.ready(3000), true, tab.failed.join());
});

test("con la página a la vista el edificio lee sus imágenes con decode(), sin trabar la página", async () => {
  const tab = building({ hidden: false, decodes: true });
  assert.equal(await tab.ready(3000), true, tab.failed.join());
  assert.equal(tab.asked.length, 2);
});
