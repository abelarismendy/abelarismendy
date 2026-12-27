// Los modelos viajan como texto. Leerlos llamaba una función por cada byte: 169.000 llamadas que congelaban un celular lento.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

const read = (name) => readFileSync(join(process.env.OUT ?? "out", "inicio", name), "utf8");
const data = (file, id) => { const window = {}; new Function("window", "self", "globalThis", `var DATOS = window.DATOS = {}; ${read(file)}`)(window, window, window); return window.DATOS[id]; };

// Un Uint8Array que cuenta cuántas veces le pasan una función por letra, con o sin la lectura nativa.
function spy(native) {
  const calls = { from: 0, native: 0 };
  class Bytes extends Uint8Array {
    static from(...args) { calls.from++; return Uint8Array.from(...args); }
  }
  if (native) Bytes.fromBase64 = (text) => { calls.native++; const b = Buffer.from(text, "base64"); return new Uint8Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length)); };
  else Bytes.fromBase64 = undefined;
  return { Bytes, calls };
}

// La línea que lee la sala de redes y la función del robot, tal como salieron publicadas.
function networks(lang, Bytes, model) {
  const code = read(`pagina.${lang}.js`), D = { redes: { ...model } };
  const helper = code.split("\n").find((line) => line.startsWith("const bytes =")) ?? "";
  const loop = code.match(/for \(const k of \['v', 't', 'e'\]\) D\.redes\[k\] = [^\n]*?\.buffer\);/)[0];
  new Function("D", "Uint8Array", `${helper}\n${loop}`)(D, Bytes);
  return D.redes;
}
function robot(Bytes, text) {
  const code = read("robot3d.js"), start = code.indexOf("function bytes(a){");
  return new Function("Uint8Array", `${code.slice(start, code.indexOf("const datos=", start))}; return bytes;`)(Bytes)(text);
}

const model = data("datos-redes.js", "m-redes"), body = data("datos-real.js", "m-real");
const same = (made, text) => assert.ok(Buffer.from(made.buffer, made.byteOffset, made.byteLength).equals(Buffer.from(text, "base64")));

for (const native of [true, false]) {
  const how = native ? "con la lectura del navegador" : "en un navegador sin ella";
  for (const lang of ["en", "es"]) {
    test(`${lang} · la sala de redes se lee ${how}, sin una llamada por letra y con los mismos bytes`, () => {
      const { Bytes, calls } = spy(native), made = networks(lang, Bytes, model);
      assert.deepEqual(calls, { from: 0, native: native ? 3 : 0 });
      for (const key of ["v", "t", "e"]) { assert.ok(made[key] instanceof Int16Array); same(made[key], model[key]); }
    });
  }
  test(`el robot se lee ${how}, con los mismos bytes`, () => {
    const { Bytes, calls } = spy(native);
    for (const key of ["v", "t"]) same(robot(Bytes, body[key]), body[key]);
    assert.deepEqual(calls, { from: 0, native: native ? 2 : 0 });
  });
}
