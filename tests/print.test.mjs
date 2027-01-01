// Al imprimir o guardar en PDF se lee toda la historia. En pantalla solo hay un texto a la vez y los demás esperan ocultos.
// Necesita un Chrome: usa CHROME si está puesto, o el que encuentre. Sin Chrome, la prueba se salta y lo dice.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { extname, join } from "node:path";
import { test } from "node:test";

const OUT = process.env.OUT ?? "out";
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".woff2": "font/woff2" };

function findChrome() {
  const cache = join(homedir(), ".cache/ms-playwright");
  const shells = existsSync(cache) ? readdirSync(cache).filter((name) => name.startsWith("chromium_headless_shell-")) : [];
  return [
    process.env.CHROME,
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    ...shells.map((name) => join(cache, name, "chrome-headless-shell-linux64/chrome-headless-shell"))
  ].find((file) => file && existsSync(file));
}

async function openPage(chrome, url) {
  const profile = mkdtempSync(join(tmpdir(), "print-"));
  const browser = spawn(chrome, ["--headless", "--remote-debugging-port=0", `--user-data-dir=${profile}`, "--window-size=1280,800",
    "--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--host-resolver-rules=MAP *.googletagmanager.com 127.0.0.1", "about:blank"]);
  const port = await new Promise((resolve, reject) => {
    let log = "";
    browser.on("exit", () => reject(new Error(`Chrome no abrió: ${log}`)));
    browser.stderr.on("data", (data) => { log += data; const at = /ws:\/\/[^:]+:(\d+)/.exec(log); if (at) resolve(at[1]); });
  });
  const [tab] = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).filter((item) => item.type === "page");
  const socket = new WebSocket(tab.webSocketDebuggerUrl), waiting = new Map();
  await new Promise((resolve) => socket.addEventListener("open", resolve));
  socket.addEventListener("message", ({ data }) => { const { id, result } = JSON.parse(data); waiting.get(id)?.(result); });
  const send = (method, params = {}) => new Promise((resolve) => { const id = waiting.size + 1; waiting.set(id, resolve); socket.send(JSON.stringify({ id, method, params })); });
  const run = async (code) => {
    const { result, exceptionDetails } = await send("Runtime.evaluate", { expression: code, awaitPromise: true, returnByValue: true });
    assert.equal(exceptionDetails, undefined, exceptionDetails?.exception?.description);
    return result.value;
  };
  const until = async (code) => {
    for (const end = Date.now() + 25_000; Date.now() < end; await new Promise((resolve) => setTimeout(resolve, 100))) if (await run(code)) return;
    assert.fail(`no llegó a cumplirse: ${code}`);
  };
  await send("Page.navigate", { url });
  return {
    run, until,
    print: (on) => send("Emulation.setEmulatedMedia", { media: on ? "print" : "" }),
    async close() {
      if (browser.exitCode === null) await new Promise((resolve) => { browser.once("close", resolve); browser.kill(); });
      rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
    }
  };
}

const HIDDEN = `(() => {
  const visible = (element) => { for (let at = element; at; at = at.parentElement) { const style = getComputedStyle(at); if (style.opacity < .9 || style.visibility === "hidden" || style.display === "none") return false; } return element.getBoundingClientRect().height > 1; };
  return [...document.querySelectorAll(".portada h1, .pz .dice, .pz .pie, .final h2")].filter((element) => !visible(element)).map((element) => element.textContent.trim());
})()`;
const APPS = `[...document.querySelectorAll("#propios h2, #propios p")].filter((element) => element.getBoundingClientRect().height > 1).length`;

test("al imprimir la portada se leen todos los textos, también los de las apps", { timeout: 90_000 }, async (t) => {
  const chrome = findChrome();
  if (!chrome) return t.skip("no hay un Chrome en este equipo; se puede indicar con CHROME=/ruta");
  const server = createServer((request, response) => {
    const path = decodeURI(request.url.split("?")[0]), file = join(OUT, path === "/" ? "index.html" : path);
    if (!existsSync(file)) return response.writeHead(404).end();
    response.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" }).end(readFileSync(file));
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const page = await openPage(chrome, `http://127.0.0.1:${server.address().port}/`);
  try {
    // La página con movimiento, que es la que oculta textos: sin esto la prueba pasaría sin probar nada.
    await page.until(`document.readyState === "complete" && document.documentElement.classList.contains("anima")`);
    await page.run(`scrollTo(0, document.querySelector("#propios").offsetTop)`);
    await page.until(`document.querySelector("#propios").classList.contains("al-anima")`);
    assert.ok((await page.run(HIDDEN)).length > 10, "en la pantalla debería haber un solo texto a la vez");
    await page.print(true);
    assert.deepEqual(await page.run(HIDDEN), []);
    assert.equal(await page.run(APPS), 4, "faltan la frase de las apps o sus tres líneas");
    await page.print(false);
    assert.equal(await page.run(APPS), 0, "en la pantalla el texto de las apps lo dibuja su escena");
  } finally {
    await page.close();
    server.close();
  }
});
