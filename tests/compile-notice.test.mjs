// Firefox no avisa cuándo termina de compilar. Preguntarle por un programa detenía la página hasta que la tarjeta acabara todo lo que tenía
// en cola: casi cuatro segundos mientras se arma el 3D. La página pone una marca en la cola y espera a que la tarjeta la alcance.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

const KHR = "KHR_parallel_shader_compile", LINKED = "LINK_STATUS";

// Una tarjeta de mentira con su cola: preguntar LINK_STATUS con trabajo pendiente detiene la página, como en Firefox.
function fakeGpu({ notifies = false } = {}) {
  const gl = {
    SYNC_GPU_COMMANDS_COMPLETE: "ALL", SYNC_STATUS: "STATUS", SIGNALED: "SIGNALED", LINK_STATUS: LINKED,
    queue: 0, done: 0, frozen: 0, flushed: 0, looks: 0, fences: 0, lost: false,
    isContextLost: () => gl.lost,
    getExtension: (name) => (name === KHR && notifies ? { COMPLETION_STATUS_KHR: 0x91b1, native: true } : null),
    linkProgram() { gl.queue++; },
    fenceSync() { gl.fences++; return { at: gl.queue }; },
    deleteSync() { gl.fences--; },
    getSyncParameter(mark) { gl.looks++; return gl.done >= mark.at ? "SIGNALED" : "UNSIGNALED"; },
    // En Firefox, esperar con SYNC_FLUSH_COMMANDS_BIT detiene la página hasta 1,3 s.
    clientWaitSync() { gl.frozen++; },
    flush() { gl.flushed = gl.queue; },
    getProgramParameter(_, what) {
      if (what === LINKED && gl.done < gl.queue) { gl.frozen++; gl.done = gl.queue; }
      return what === LINKED ? true : gl.done >= gl.queue;
    },
  };
  return gl;
}

// El contexto tal como lo entrega la página publicada a las escenas.
function pageContext(lang, gl, clock = { now: () => 0 }) {
  const code = readFileSync(join(process.env.OUT ?? "out", "inicio", `pagina.${lang}.js`), "utf8");
  const made = code.match(/MESA\.g = (.+?); if \(!MESA\.g\) sin3D\(\);/)[1], name = made.match(/^(\w+)\(creaLienzo/)?.[1];
  // Un solo nombre en toda la página: si `arma` tuviera otra función que se llame igual, el contexto pasaría por la equivocada.
  if (name) assert.equal(code.match(new RegExp(`\\b${name} = `, "g")).length, 1, `${name} está dos veces`);
  const start = code.indexOf(`const ${name} = `), helper = start < 0 ? "" : code.slice(start, code.indexOf("\n};", start) + 3);
  return new Function("creaLienzo", "performance", `${helper}\nreturn ${made};`)(() => gl, clock);
}

// Lo que hace cada escena: enlaza, espera el aviso si lo hay y pregunta.
function scene(gl) {
  const notice = gl.getExtension(KHR), program = {};
  gl.linkProgram(program);
  return { ready: () => !notice || gl.getProgramParameter(program, notice.COMPLETION_STATUS_KHR) !== false, ask: () => gl.getProgramParameter(program, LINKED) };
}

for (const lang of ["en", "es"]) {
  test(`${lang} · en un navegador sin aviso, las escenas esperan a la tarjeta sin detener la página`, () => {
    let now = 100, turns = 0;
    const gpu = fakeGpu(), gl = pageContext(lang, gpu, { now: () => now }), scenes = [scene(gl), scene(gl), scene(gl)];
    while (scenes.length) {
      if (++turns > 100) assert.fail("ninguna escena avanza");
      for (const one of [...scenes]) if (one.ready()) { assert.equal(one.ask(), true); scenes.splice(scenes.indexOf(one), 1); }
      now += 4;
      if (turns % 5 === 0 && gpu.done < gpu.queue) gpu.done++;
    }
    assert.equal(gpu.frozen, 0, "la página se detuvo");
    assert.equal(gpu.flushed, 3, "la cola tiene que salir hacia la tarjeta");
    assert.equal(gpu.fences, 0, "queda una marca sin soltar");
    assert.ok(gpu.looks <= Math.ceil(turns * 4 / 16) + 1, `miró la marca ${gpu.looks} veces en ${turns * 4} ms`);
  });

  test(`${lang} · si el navegador ya avisa, el contexto no se toca`, () => {
    const gpu = fakeGpu({ notifies: true }), before = { ...gpu }, gl = pageContext(lang, gpu);
    assert.equal(gl, gpu);
    assert.deepEqual({ ...gl }, before);
  });

  test(`${lang} · un contexto perdido o una marca que no llega no dejan la escena esperando`, () => {
    let now = 100;
    const lost = fakeGpu(), one = scene(pageContext(lang, lost, { now: () => now }));
    lost.lost = true;
    assert.equal(one.ready(), true);
    const stuck = fakeGpu(), two = scene(pageContext(lang, stuck, { now: () => now }));
    now = 20000;
    assert.equal(two.ready(), true);
  });

  test(`${lang} · volver a armar tras perder el contexto no envuelve dos veces`, () => {
    const gpu = fakeGpu(), once = pageContext(lang, gpu), link = once.linkProgram;
    assert.equal(pageContext(lang, once).linkProgram, link);
  });
}
