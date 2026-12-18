import { test } from "node:test";
import assert from "node:assert/strict";

// A tiny in-memory browser: localStorage and window events.
const mem = new Map();
Object.defineProperty(globalThis, "localStorage", {
  configurable: true,
  value: {
    getItem: (k) => (mem.has(k) ? mem.get(k) : null),
    setItem: (k, v) => mem.set(k, String(v)),
    removeItem: (k) => mem.delete(k),
  },
});
globalThis.window = new EventTarget();

const { createProgressStore, readProgress, markRead } = await import("./progress.ts");

test("two stores do not share ids", () => {
  const projects = createProgressStore("muninn-projeler", "muninn-projeler-progress");
  projects.mark("atlas-commerce/kurulum", true);
  assert.ok(projects.read().has("atlas-commerce/kurulum"));
  assert.ok(!readProgress().has("atlas-commerce/kurulum"));
});

test("lesson progress still works through the old functions", () => {
  markRead("24.2");
  assert.ok(readProgress().has("24.2"));
  markRead("24.2", false);
  assert.ok(!readProgress().has("24.2"));
});

test("a store notifies its own listeners", () => {
  const projects = createProgressStore("muninn-projeler", "muninn-projeler-progress");
  let calls = 0;
  const off = projects.on(() => calls++);
  projects.mark("atlas-commerce/sema-ve-veri", true);
  off();
  projects.mark("atlas-commerce/sema-ve-veri", false);
  assert.equal(calls, 1);
});
