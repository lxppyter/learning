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

const { okunanlar, okunduIsaretle, ilerlemeyiSil, ilerlemeyiDinle, ilerlemeyiCoz, ilerlemeOzeti } = await import("./ilerleme.ts");

test("a lesson can be marked and unmarked", () => {
  okunduIsaretle("dns");
  assert.ok(okunanlar().has("dns"));
  okunduIsaretle("dns", false);
  assert.ok(!okunanlar().has("dns"));
});

test("listeners hear changes until they stop listening", () => {
  let calls = 0;
  const off = ilerlemeyiDinle(() => calls++);
  okunduIsaretle("cdn");
  off();
  okunduIsaretle("cdn", false);
  assert.equal(calls, 1);
});

test("clearing removes every mark", () => {
  okunduIsaretle("dns");
  okunduIsaretle("cdn");
  ilerlemeyiSil();
  assert.equal(okunanlar().size, 0);
});

test("broken or foreign stored data reads as empty", () => {
  assert.equal(ilerlemeyiCoz("not json").size, 0);
  assert.equal(ilerlemeyiCoz('{"a":1}').size, 0);
  assert.deepEqual([...ilerlemeyiCoz('["dns", 3, "cdn"]')], ["dns", "cdn"]);
});

const sira = ["a", "b", "c", "d"];

test("the next lesson is the first written one not yet read", () => {
  const o = ilerlemeOzeti(sira, new Set(["a", "c"]), new Set(["a"]));
  assert.equal(o.okunan, 1);
  assert.equal(o.siradaki, "c");
});

test("unwritten lessons are never suggested and read marks on them are not counted", () => {
  const o = ilerlemeOzeti(sira, new Set(["a"]), new Set(["a", "b"]));
  assert.equal(o.okunan, 1);
  assert.equal(o.siradaki, undefined);
});
