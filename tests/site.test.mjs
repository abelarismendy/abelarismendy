// Revisa el sitio ya compilado. Uso: yarn build && yarn test  (OUT=otra/carpeta para probar otra compilación)
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const OUT = process.env.OUT ?? "out";
const SITE = "https://abel.arismendy.co";
const read = (file) => readFileSync(join(OUT, file), "utf8");
const cases = readdirSync(join(OUT, "work"), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);
const pages = [
  { path: "/", html: read("index.html") },
  ...cases.map((slug) => ({ path: `/work/${slug}/`, html: read(`work/${slug}/index.html`) }))
];
const css = readdirSync(join(OUT, "_next/static"), { recursive: true })
  .filter((file) => file.endsWith(".css"))
  .map((file) => read(join("_next/static", file)))
  .join("\n");
const meta = (html, key) =>
  html.match(new RegExp(`<meta (?:name|property)="${key}" content="([^"]*)"`))?.[1];
const isLocalFile = (url) => url.startsWith("/") && !url.startsWith("//");
const exists = (url) => {
  const path = decodeURI(url.split(/[?#]/)[0]);
  return existsSync(join(OUT, path.endsWith("/") ? `${path}index.html` : path));
};

test("ningún enlace, imagen o fondo local apunta a un archivo que no existe", () => {
  const missing = new Set();
  for (const { path, html } of pages) {
    for (const [, url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (isLocalFile(url) && !exists(url)) missing.add(`${path} -> ${url}`);
    }
  }
  for (const [, url] of css.matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
    if (isLocalFile(url) && !exists(url)) missing.add(`css -> ${url}`);
  }
  assert.deepEqual([...missing], []);
});

test("las anclas internas existen en su página", () => {
  const missing = [];
  for (const { path, html } of pages) {
    for (const [, target, id] of html.matchAll(/href="(\/?)#([^"]+)"/g)) {
      const source = target ? pages[0].html : html;
      if (!source.includes(`id="${id}"`)) missing.push(`${path} -> #${id}`);
    }
  }
  assert.deepEqual(missing, []);
});

test("cada página tiene su propia vista al compartir, de 1200x630", () => {
  for (const { path, html } of pages) {
    const image = meta(html, "og:image");
    assert.ok(image, `${path} sin og:image`);
    assert.equal(meta(html, "twitter:image"), image, `${path}: twitter:image distinto`);
    assert.equal(meta(html, "twitter:title"), meta(html, "og:title"), `${path}: twitter:title distinto`);
    const png = readFileSync(join(OUT, image.replace(SITE, "")));
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630], path);
  }
  const images = pages.map(({ html }) => meta(html, "og:image"));
  assert.equal(new Set(images).size, pages.length, "hay páginas con la misma imagen");
});

test("el mapa del sitio lista solo lo que se puede indexar", () => {
  const listed = [...read("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url).sort();
  const indexable = pages
    .filter(({ html }) => !/noindex/.test(meta(html, "robots") ?? ""))
    .map(({ path }) => SITE + path)
    .sort();
  assert.deepEqual(listed, indexable);
});

test("solo salen los casos aprobados para publicar", () => {
  assert.deepEqual(cases, ["chamo"]);
});

test("el único PDF que sale con el sitio es el CV público", () => {
  const pdfs = readdirSync(OUT, { recursive: true }).filter((file) => /\.pdf$/i.test(file));
  assert.deepEqual(pdfs, ["inicio/Abel-Arismendy-CV.pdf"]);
});

test("la portada carga sus archivos y no deja nada privado", () => {
  const home = pages[0].html;
  const files = readdirSync(join(OUT, "inicio"), { recursive: true }).filter((file) => /\.(js|css|svg)$/.test(file));
  assert.ok(files.length > 5, "faltan las escenas");
  for (const [name, text] of [["index.html", home], ...files.map((file) => [file, read(join("inicio", file))])]) {
    assert.doesNotMatch(text, /\/home\/|\/tmp\/|\/mnt\/|localhost|thread:|San Francisco|\b(?:Chamo|Pilas)\b/, name);
  }
  assert.match(home, /<html[^>]* lang="en"/);
  const shown = home.replace(/<template[\s\S]*?<\/template>/g, "");
  assert.equal([...shown.matchAll(/<h1[\s>]/g)].length, 1, "debe haber un solo h1");
  assert.match(home, /mailto:abel@arismendy\.co\?subject=/);
  assert.match(home, /creativecommons\.org\/licenses\/by-nc-nd\/4\.0/, "falta el crédito de Pepper");
});

test("la portada muestra el símbolo desde el primer momento, sin esperar otros archivos", () => {
  const home = pages[0].html.replace(/<template[\s\S]*?<\/template>/g, "");
  const photo = home.match(/<img id="cartel" src="([^"]+)"/)?.[1];
  assert.ok(photo, "falta la foto que se ve mientras llega el 3D");
  assert.ok(home.includes(`rel="preload" href="${photo}"`), "la foto no se pide de primera");
  assert.doesNotMatch(home, /class="[^"]*\bespera\b/, "vuelve a salir el dibujo plano mientras carga");
  assert.doesNotMatch(home, /<link[^>]+rel="stylesheet"/, "hay un estilo aparte que frena el primer cuadro");
  for (const [tag] of home.matchAll(/<script[^>]+src="\/inicio\/[^>]*>/g)) assert.match(tag, /\s(?:defer|async)\b/, tag);
});

test("un iPhone con ahorro de batería, que dibuja cada 33 ms, no congela las escenas", () => {
  const scenes = readdirSync(join(OUT, "inicio")).filter((file) => file.endsWith(".js"));
  let rules = 0;
  for (const file of scenes) {
    for (const [, limit] of read(join("inicio", file)).matchAll(/performance\.now\(\)\s*-\s*\w+\s*>\s*(?:\(\w+\s*<\s*1\s*\?\s*\d+\s*:\s*)?(\d+)\)?\s*\?\s*\w+\s*\+\s*1/g)) {
      rules += 1;
      assert.ok(Number(limit) > 40, `${file}: un cuadro de ${limit} ms ya cuenta como lento`);
    }
  }
  assert.ok(rules >= 7, `solo se encontraron ${rules} escenas que miden su ritmo`);
});

test("el símbolo se vuelve a pintar al llegar de golpe al final", () => {
  for (const file of ["inicio/pagina.en.js", "inicio/pagina.es.js"]) {
    const page = read(file);
    const draws = [...page.matchAll(/(?:SIM\.mod|FIN\.f = f; m)\.pinta\(\{[^}]*\}\)/g)];
    assert.equal(draws.length, 3, `${file}: la portada, su dibujo de prueba y el final pintan el símbolo`);
    // Al cambiar de manos el lienzo se borra: ahí el símbolo tiene que olvidar el cuadro que ya había pintado.
    const handover = page.match(/function toma\([\s\S]*?\n\}/)?.[0] ?? "";
    assert.match(handover, /\.clear\([\s\S]*olvidan\(\)/, `${file}: el lienzo se borra y las escenas no se enteran`);
    const forget = page.match(/function olvidan\([\s\S]*?\n/)?.[0] ?? "";
    assert.match(forget, /FIN\.f = ''[\s\S]*SIM\.mod\.olvida\(\)/, `${file}: el lienzo se borra y el símbolo no se entera`);
  }
});

// El cargador de la portada, con una red de mentira. `net(url, times)` dice cómo termina cada pedido: "ok", "corta" o "cuelga".
const loader = (file, net, { old = false } = {}) => {
  const code = read(file);
  const source = code.slice(code.indexOf("const RUTAS"), code.indexOf("const rec ="));
  const asked = {};
  const ends = (url) => net(url, (asked[url] = (asked[url] ?? 0) + 1));
  // Un <script> con lo que ya bajó fetch (blob:) no sale a la red; con una dirección, sí.
  const head = {
    appendChild: (script) => {
      const end = script.src.startsWith("blob:") ? "ok" : ends(script.src);
      if (end !== "cuelga") queueMicrotask(end === "ok" ? script.onload : script.onerror);
    }
  };
  const fetch = (url, { signal }) =>
    new Promise((resolve, reject) => {
      const end = ends(url);
      if (end === "corta") reject(new TypeError("network error"));
      if (end === "cuelga") signal.addEventListener("abort", () => reject(signal.reason));
      if (end === "ok") resolve(new Response("x"));
      if (end === "404") resolve(new Response("", { status: 404 }));
    });
  const later = (run, ms) => setTimeout(run, ms / 100); // el tiempo corre cien veces más rápido
  const scope = {
    window: old ? {} : { fetch, AbortController, ReadableStream },
    document: { createElement: () => ({ remove() {} }), head },
    fetch,
    setTimeout: later,
    addEventListener() {},
    removeEventListener() {}
  };
  const load = new Function(...Object.keys(scope), `${source}; return carga;`)(...Object.values(scope));
  // "nunca" es el equivalente a 30 s sin respuesta.
  const result = (name) =>
    Promise.race([load(name).then(() => "llegó", () => "falló"), new Promise((resolve) => later(() => resolve("nunca"), 30000))]);
  return { result, load, asked };
};

test("si a una escena se le corta la red, su archivo se vuelve a pedir en vez de quedarse sin 3D", async () => {
  for (const file of ["inicio/pagina.en.js", "inicio/pagina.es.js"]) {
    const { result } = loader(file, (url, times) => (times === 1 ? "corta" : "ok"));
    assert.equal(await result("gpu3d"), "falló", file);
    assert.equal(await result("gpu3d"), "llegó", `${file}: el fracaso quedó guardado`);
  }
});

test("un archivo que se queda colgado se suelta y se puede volver a pedir", async () => {
  for (const file of ["inicio/pagina.en.js", "inicio/pagina.es.js"]) {
    const { result } = loader(file, (url, times) => (times === 1 ? "cuelga" : "ok"));
    assert.equal(await result("gpu3d"), "falló", `${file}: espera para siempre`);
    assert.equal(await result("gpu3d"), "llegó", file);
  }
});

test("un archivo que no existe no se pide para siempre", async () => {
  for (const file of ["inicio/pagina.en.js", "inicio/pagina.es.js"]) {
    const { load } = loader(file, () => "404");
    const again = [];
    for (let i = 0; i < 4; i++) again.push(await load("gpu3d").then(() => "llegó", (error) => error.red));
    assert.deepEqual(again, [true, true, true, false], file);
    const { load: cut } = loader(file, () => "corta");
    for (let i = 0; i < 8; i++) assert.equal(await cut("gpu3d").catch((error) => error.red), true, `${file}: un corte de red sí se reintenta`);
  }
});

test("en un navegador sin fetch por trozos, un archivo colgado también se suelta", async () => {
  for (const file of ["inicio/pagina.en.js", "inicio/pagina.es.js"]) {
    const { load, asked } = loader(file, (url, times) => (Object.keys(asked).length === 1 && times === 1 ? "cuelga" : "ok"), { old: true });
    assert.equal(await Promise.race([load("gpu3d").then(() => "llegó", () => "falló"), new Promise((resolve) => setTimeout(resolve, 600, "nunca"))]), "falló", `${file}: espera para siempre`);
    assert.equal(await load("gpu3d").then(() => "llegó", () => "falló"), "llegó", file);
    assert.equal(Object.keys(asked).length, 2, `${file}: con la misma dirección el navegador se engancha a la descarga colgada`);
  }
});

test("con buena red, cada archivo de la portada se baja una sola vez", async () => {
  const { result, asked } = loader("inicio/pagina.en.js", () => "ok");
  for (const name of ["simbolo3d", "gpu3d", "gpu3d", "m-real"]) assert.equal(await result(name), "llegó");
  assert.deepEqual(Object.values(asked), [1, 1, 1]);
});

test("si se pierde el contexto de WebGL, el armado que iba a medias se abandona en ese momento", () => {
  for (const file of ["inicio/pagina.en.js", "inicio/pagina.es.js"]) {
    const lost = read(file).match(/'webglcontextlost', e => (\{[\s\S]*?\n {2}\})\);/)?.[1];
    assert.ok(lost, `${file}: nadie atiende la pérdida del contexto`);
    const empty = () => ({ mod: {}, lista: true });
    const turn = new Function("e", "E", "MESA", "ROBOT", "REDES", "INI", "SIM", "TOPE", "ESCENAS", "calla", `let l = {}, armaN = 1; ${lost} return armaN;`)(
      { preventDefault() {} }, { armado: true }, { tex: new Map() }, empty(), empty(), empty(), empty(), {}, { gpu: empty() }, () => {}
    );
    assert.notEqual(turn, 1, `${file}: el armado viejo sigue y puede dar por lista una página vacía`);
  }
});

test("mientras el archivo del robot no llega se ve su foto, no un hueco", () => {
  for (const file of ["inicio/pagina.en.js", "inicio/pagina.es.js"]) {
    const line = read(file).match(/^ *if \(.*\bfija = .*rec\('robot-real\.webp'\).*$/m)?.[0];
    assert.ok(line, `${file}: el robot perdió su foto de respaldo`);
    const still = (ROBOT, armado) =>
      new Function("ROBOT", "E", "HR", "ON", "anima", "F", "RESP_ROBOT", "rec", "sm", "v", `let fija = "", act = ""; ${line} return fija;`)(
        ROBOT, { armado }, { velo: [4.97, 5.1] }, () => true, () => true, {}, ["a", "b"], (name) => name, () => 0, 5.2
      );
    assert.match(still({ mod: null, lista: false }, false), /robot-real/, `${file}: aún no llega y no se ve nada`);
    assert.match(still({ mod: {}, lista: false }, false), /robot-real/, `${file}: compila y no se ve nada`);
    assert.equal(still({ mod: {}, lista: true }, true), "", `${file}: la foto tapa el 3D`);
    assert.equal(still({ mod: null, lista: false }, true), "", `${file}: sin robot, ahí va el laboratorio`);
  }
});

test("la portada reserva el alto de las apps, para que ir directo al final llegue al final", () => {
  const rule = read("index.html").match(/html\.anima\.gl #propios:not\(\.al-no\) ?\{([^}]*)\}/);
  assert.ok(rule, "el alto de #propios no puede esperar a que se arme su escena");
  assert.match(rule[1], /height: ?300svh/);
});

test("el final de la portada enlaza el CV, LinkedIn y GitHub", () => {
  const ending = read("index.html").match(/<section[^>]*id="cierre"[\s\S]*?<\/section>/)?.[0] ?? "";
  for (const href of ["/inicio/Abel-Arismendy-CV.pdf", "https://www.linkedin.com/in/abelarismendy/", "https://github.com/abelarismendy"])
    assert.ok(ending.includes(`href="${href}"`), href);
});

test("el pie del portátil se entiende sin saber qué es una Canaima ni Wine, y lleva al video", () => {
  const captions = [...pages[0].html.matchAll(/id="pz-canaima"[\s\S]*?<p class="pie">([\s\S]*?)<\/p>/g)].map(([, text]) => text);
  assert.equal(captions.length, 2, "uno en inglés y uno en español");
  for (const text of captions) {
    assert.doesNotMatch(text, /Canaima|Wine/);
    assert.match(text, /href="https:\/\/www\.youtube\.com\/watch\?v=pwEiE8H4LkU"[^>]*>YouTube</);
  }
});

test("la portada dice qué carrera estudió y cuándo, en los dos idiomas", () => {
  const [english, spanish] = pages[0].html.split('<template id="es"');
  assert.match(english, /computer and systems engineering/);
  assert.match(english, /2020 to 2025/);
  assert.match(spanish, /Ingeniería de Sistemas/);
  assert.match(spanish, /2020 a 2025/);
});

test("los tres palos del edificio de Los Andes llevan bandera", () => {
  assert.match(read("inicio/edificio3d.js"), /drawArraysInstanced\(gl\.TRIANGLES, ?0, ?\d+, ?3\)/);
});

test("los archivos de la portada se pueden guardar un año: cambian de dirección al cambiar", () => {
  const { headers } = JSON.parse(readFileSync("vercel.json", "utf8"));
  assert.ok(headers.some(({ source, headers: h }) => source.startsWith("/inicio/") && h.some(({ value }) => /immutable/.test(value))));
  const loose = [...pages[0].html.matchAll(/\/inicio\/[\w.-]+(\?v=[0-9a-f]+)?/g)].filter(([url, v]) => !v && !url.endsWith(".pdf")).map(([url]) => url);
  assert.deepEqual([...new Set(loose)], []);
});

test("la portada en español no deja frases en inglés", () => {
  const spanish = pages[0].html.split('<template id="es"')[1]?.split("</template>")[0];
  assert.ok(spanish, "falta la portada en español");
  for (const text of ["engineer in Bogotá", "I design and code", "needs you", ">Components<", ">Permissions<", "Perception lead", "App that", "Let's build", "Let's%20build"]) {
    assert.ok(!spanish.includes(text), text);
  }
  for (const lang of ["en", "es"]) {
    const apps = JSON.parse(read(`inicio/pagina.${lang}.js`).match(/const textosApps = (.+);/)[1]);
    assert.match(JSON.stringify(apps.en), /coworkers' code/);
    assert.doesNotMatch(JSON.stringify(apps.es), /Only one model|coworkers' code|needs you/);
  }
});

test("un enlace externo no lleva el atributo download", () => {
  for (const { path, html } of pages) {
    for (const [tag] of html.matchAll(/<a [^>]*href="https?:[^>]*>/g)) {
      assert.doesNotMatch(tag, /\sdownload/, `${path}: ${tag}`);
    }
  }
});

test("los textos secundarios cumplen el contraste AA", () => {
  const token = (name) => css.match(new RegExp(`--${name}:\\s*#([0-9a-f]{3,6})`, "i"))[1];
  const luminance = (hex) => {
    const full = hex.length === 3 ? [...hex].map((c) => c + c).join("") : hex;
    const [r, g, b] = [0, 2, 4]
      .map((i) => parseInt(full.slice(i, i + 2), 16) / 255)
      .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  for (const text of ["muted", "faint"]) {
    for (const surface of ["ink", "ink-soft", "surface"]) {
      const [a, b] = [luminance(token(text)), luminance(token(surface))].sort((x, y) => y - x);
      const ratio = (a + 0.05) / (b + 0.05);
      assert.ok(ratio >= 4.5, `--${text} sobre --${surface}: ${ratio.toFixed(2)}`);
    }
  }
});

test("no se publica ninguna referencia a pull requests", () => {
  for (const { path, html } of pages) {
    assert.doesNotMatch(html, /PRs? #\d+|github\.com\/[^"\/]+\/[^"\/]+\/pull/i, path);
  }
});
