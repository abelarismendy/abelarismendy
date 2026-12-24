import assert from "node:assert/strict";
import { test } from "node:test";
import { keepTitle } from "../lib/keep-title.ts";

test("el título en español sobrevive a que Next reescriba el suyo al hidratar", () => {
  const doc = { title: "In English", head: {} };
  let changed;
  let connected = false;
  class FakeObserver {
    constructor(callback) {
      changed = callback;
    }
    observe() {
      connected = true;
    }
    disconnect() {
      connected = false;
    }
  }
  const writeFromNext = (title) => {
    doc.title = title;
    if (connected) changed();
  };

  const stop = keepTitle("En español", doc, FakeObserver);
  assert.equal(doc.title, "En español");
  writeFromNext("In English");
  assert.equal(doc.title, "En español");

  stop();
  writeFromNext("Next page");
  assert.equal(doc.title, "Next page");
});
