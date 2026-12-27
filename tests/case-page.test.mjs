import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

const out = process.env.OUT ?? "out";
const cases = readdirSync(join(out, "work"), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map(({ name }) => `work/${name}/index.html`);

for (const path of [...cases, "404.html", "404/index.html", "_not-found/index.html"]) {
  const html = readFileSync(join(out, path), "utf8");

  test(`${path} funciona sin los guiones de Next y con menos de 3 KB propios`, () => {
    assert.doesNotMatch(html, /__next_f|<(?:script|link)\b[^>]*\/_next\/[^>]*\.js/, path);
    const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)];
    const urls = scripts.map(([, attrs]) => attrs.match(/src="([^"]+)"/)?.[1]).filter(Boolean);
    assert.deepEqual(urls, ["https://www.googletagmanager.com/gtag/js?id=G-4MHXGWPL5S"]);
    const js = scripts.map(([, , code]) => code).join("");
    assert.ok(Buffer.byteLength(js) < 3000, path);
    assert.equal(js.match(/gtag\('config', 'G-4MHXGWPL5S'\)/g)?.length, 1);
    assert.ok(html.split("</head>")[0].includes("abel-locale"), path);
  });

  test(`${path} incluye ambos idiomas, sin repetir identificadores`, () => {
    assert.match(html, /<html lang="en"/, path);
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id);
    assert.equal(ids.length, new Set(ids).size, path);
    for (const locale of ["en", "es"]) assert.ok(html.includes(`data-locale="${locale}"`), path);
    if (!path.startsWith("work/")) {
      assert.ok(html.includes("Back to the portfolio") && html.includes("Volver al portafolio"));
      assert.match(html, /name="robots" content="noindex"/, path);
    } else {
      assert.ok(html.includes("Skip to main content") && html.includes("Saltar al contenido principal"));
      assert.ok(ids.includes("main") && ids.includes("top"));
      assert.match(html, /aria-pressed="true"/, path);
      if (path === "work/chamo/index.html") {
        assert.ok(html.includes("Move Rappi") && html.includes("Pasar Rappi"));
        assert.match(html, /role="status"/, path);
      }
    }
  });
}

test("la exportación rechaza un documento desconocido", async () => {
  const { staticPage } = await import("../scripts/static-page.mjs");
  assert.throws(() => staticPage("<html><head></head><body></body></html>"), /Unexpected/);

  const html = readFileSync(join(out, "404.html"), "utf8");
  const next = '<script src="/_next/static/app.js"></script><script>self.__next_f.push([1])</script>';
  const input = html.replace("</body>", next + "</body>");
  assert.equal(staticPage(input, out, "404.html"), html);
  const changed = input.replace("</body>", '<script type="module">newRuntime()</script></body>');
  assert.throws(() => staticPage(changed, out, "404.html"), /unknown scripts/);
});
