import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

// Match only the tags emitted by the static export. A change to Next's format
// should stop the build before we write any page.
export function staticPage(html, out, path) {
  const check = (ok, what) => {
    if (!ok) throw new Error(`Unexpected static export in ${path}: ${what}`);
  };
  check(html.startsWith('<!DOCTYPE html><html lang="en"><head>') && html.endsWith("</body></html>"), "document");
  check(html.includes("</head><body>"), "missing head or body");
  check(html.includes('src="/_next/') && html.includes("self.__next_f.push("), "missing Next scripts");

  const page = html
    .replace(/<link rel="preload" as="script" [^>]*href="\/_next\/static\/[^"]+\.js"[^>]*\/>/g, "")
    .replace(/<script src="\/_next\/static\/[^"]+\.js"[^>]*><\/script>/g, "")
    .replace(/<script>\(self\.__next_f=self\.__next_f\|\|\[\]\)\.push\([\s\S]*?<\/script>/g, "")
    .replace(/<script>self\.__next_f\.push\([\s\S]*?<\/script>/g, "")
    .replace(/<link rel="stylesheet" href="(\/_next\/static\/[^"]+\.css)"[^>]*\/>/g, (_, href) => {
      const css = readFileSync(join(out, href), "utf8");
      check(css && !/<\/style|url\(|@import/i.test(css), "stylesheet is not self-contained");
      return `<style>${css}</style>`;
    });

  check(!/\/_next\/|__next_f/.test(page), "unrecognized Next assets");
  check(page.includes('data-locale="en"') && page.includes('data-locale="es"'), "missing translation");
  check(page.includes(".site-canvas") && page.includes("</main>"), "missing styles or content");
  check(page.split("</head>")[0].includes('id="choose-locale"'), "language must be set before paint");
  const expected = ["choose-locale", "google-analytics"];
  if (path.startsWith("work/")) expected.push("case-controls", "proposal-controls");
  for (const id of expected) check(page.includes(`<script id="${id}">`), `missing ${id}`);
  check(page.includes('src="https://www.googletagmanager.com/gtag/js?id='), "missing analytics");
  check(page.match(/<script\b/g)?.length === expected.length + 1, "unknown scripts");
  return page;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const out = "out";
  const cases = readdirSync(join(out, "work"), { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map(({ name }) => `work/${name}/index.html`);
  if (!cases.length) throw new Error("Unexpected static export: no case studies");
  const paths = [...cases, "404.html", "404/index.html", "_not-found/index.html"];
  const pages = paths.map((path) => staticPage(readFileSync(join(out, path), "utf8"), out, path));
  paths.forEach((path, i) => writeFileSync(join(out, path), pages[i]));
}
