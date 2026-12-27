// Con «reducir movimiento» la página muestra imágenes fijas. El 3D que no se ve no se pide hasta que alguien active el movimiento.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

const tick = () => new Promise((resolve) => setImmediate(resolve));

// Corre las líneas del arranque tal como salieron publicadas, con un navegador de mentira.
function open(lang, reduced, download = Promise.resolve()) {
  const code = readFileSync(join(process.env.OUT ?? "out", "inicio", `pagina.${lang}.js`), "utf8");
  const listeners = [], log = [];
  const calma = {
    matches: reduced,
    addEventListener: (_, run, options) => listeners.push({ run, once: options?.once }),
    removeEventListener: (_, run) => { const at = listeners.findIndex((item) => item.run === run); if (at >= 0) listeners.splice(at, 1); },
  };
  const lines = code.split("\n").filter((line) => /^(const enMovimiento|let yaTibias|if \(ON\('apps'\)|else PRO\.el|const armaPropios|  \.catch\(e => \{ PRO\.el)/.test(line));
  const start = code.slice(code.lastIndexOf("\nif (hayGL) {"));
  const scope = {
    calma, hayGL: true, E: {}, armaN: 0, PRO: { mod: null, el: { classList: { add() {}, remove() {} } } }, ON: () => true,
    raiz: { classList: { contains: () => true } }, lienzo: { addEventListener() {} }, pide() {},
    cerca: async () => {}, alPintar: (run) => queueMicrotask(run), arma: () => log.push("3d"),
    carga: () => download, debajo: async () => {}, preparaApps: async () => { log.push(calma.matches ? "apps quietas" : "apps"); scope.PRO.mod = { viva: !calma.matches }; }, calientaApps() {},
    remide() {}, console, espera: async () => {}, tras: () => 0,
  };
  new Function(...Object.keys(scope), `${lines.join("\n")}\n${start}`)(...Object.values(scope));
  return {
    log,
    async reduce(matches) {
      calma.matches = matches;
      for (const item of [...listeners]) { if (item.once) listeners.splice(listeners.indexOf(item), 1); item.run(); await tick(); }
      await tick();
    },
  };
}

for (const lang of ["en", "es"]) {
  test(`${lang} · sin movimiento no se pide el 3D ni las apps; al activarlo se arman una sola vez`, async () => {
    const page = open(lang, true);
    await tick();
    assert.deepEqual(page.log, []);
    // Un aviso que llega con la opción todavía puesta no cuenta: las apps se armarían quietas y ya no se moverían.
    await page.reduce(true);
    assert.deepEqual(page.log, []);
    await page.reduce(false);
    assert.deepEqual([...page.log].sort(), ["3d", "apps"]);
    for (let i = 0; i < 3; i++) { await page.reduce(true); await page.reduce(false); }
    assert.equal(page.log.length, 2);
  });

  test(`${lang} · si vuelve a pedir calma mientras las apps bajan, se arman cuando la quite y sí se mueven`, async () => {
    for (const reduced of [true, false]) {
      let arrive;
      const page = open(lang, reduced, new Promise((resolve) => { arrive = resolve; }));
      await page.reduce(false);
      await page.reduce(true);
      arrive();
      await tick();
      assert.ok(!page.log.includes("apps quietas"), "las apps quedaron quietas para siempre");
      await page.reduce(false);
      assert.equal(page.log.filter((entry) => entry === "apps").length, 1);
    }
  });

  test(`${lang} · una visita normal arma el 3D sin esperar nada`, async () => {
    const page = open(lang, false);
    await tick();
    assert.deepEqual([...page.log].sort(), ["3d", "apps"]);
  });
}
