import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const html = readFileSync((process.env.OUT ?? "out") + "/index.html", "utf8");
const start = html.indexOf("(function (d, r) {\n  var CLAVE");
const end = "})(document, document.documentElement);";
const script = html.slice(start, html.indexOf(end, start) + end.length);

// The real inline script, with just the DOM operations used by the switch.
function page() {
  const text = data => ({ nodeType: 3, nodeName: "#text", data, cloneNode: () => text(data) });
  function element(nodeName, attrs, ...childNodes) {
    return {
      nodeType: 1, nodeName, childNodes,
      get attributes() { return Object.entries(attrs).map(([name, value]) => ({ name, value })); },
      getAttribute: k => attrs[k] ?? null,
      setAttribute: (k, value) => { attrs[k] = value; },
      replaceChildren(...children) { this.childNodes = children; },
      get dataset() { return { a: attrs["data-a"] }; },
      cloneNode() { return element(nodeName, { ...attrs }, ...childNodes.map(n => n.cloneNode())); },
      isEqualNode(other) { return JSON.stringify(this) === JSON.stringify(other); },
      closest() { return this; }
    };
  }
  const button = lang => element("BUTTON", { "data-a": lang, lang }, text(lang.toUpperCase()));
  const children = [button("es"), element("P", {}, text("Hello"))];
  const spanish = [button("en"), element("P", {}, text("Hola"), element("B", {}, text("!")))];
  const meta = { content: "English" }, saved = new Map(), events = {};
  const document = {
    title: "Home", documentElement: { classList: { remove() {} }, scrollHeight: 1000 },
    body: { children, appendChild() {} },
    getElementById: () => ({ content: { children: spanish }, dataset: { titulo: "Inicio", descripcion: "Español" } }),
    querySelector: () => meta, querySelectorAll: () => [], createElement: () => ({}),
    addEventListener: (name, fn) => { events[name] = fn; }
  };
  const storage = { getItem: k => saved.get(k) ?? null, setItem: (k, v) => saved.set(k, v), removeItem: k => saved.delete(k) };
  const window = { reloads: 0 };
  runInNewContext(script, {
    document, window, location: { reload() { window.reloads++; } },
    navigator: { language: "en" }, localStorage: storage, sessionStorage: storage,
    addEventListener() {}, setTimeout() {}, scrollTo() {}, scrollY: 250, innerHeight: 500
  });
  return { window, document, meta, saved, children, click: () => events.click({ target: children[0] }) };
}

test("switching languages keeps the document alive", () => {
  const p = page();
  p.click();
  assert.equal(p.window.reloads, 0);
  assert.equal(p.document.documentElement.lang, "es");
  assert.equal(p.saved.get("abel-locale"), "es");
  assert.equal(p.meta.content, "Español");
  assert.equal(p.children[0].dataset.a, "en");
});

test("a round trip restores the exact original markup", () => {
  const p = page(), original = JSON.stringify(p.children);
  p.click();
  assert.notEqual(JSON.stringify(p.children), original);
  p.click();
  assert.equal(JSON.stringify(p.children), original);
  assert.equal(p.meta.content, "English");
  assert.equal(p.document.title, "Home");
});

test("a failed language change reloads with the saved position", () => {
  const p = page();
  let attempted = false;
  p.window.cambiaIdioma = () => { attempted = true; throw Error("failed layout"); };
  p.click();
  assert.ok(attempted);
  assert.equal(p.window.reloads, 1);
  assert.equal(p.saved.get("abel-punto"), "|0.5");
  assert.equal(p.saved.get("abel-locale"), "es");
});
