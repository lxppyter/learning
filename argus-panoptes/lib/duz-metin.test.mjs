import test from "node:test";
import assert from "node:assert/strict";
import { loadTopics } from "../scripts/icerik.mjs";
import { duzMetin } from "./duz-metin.ts";

test("bağlantı, kalın ve kod işaretlerini kaldırır, A* gibi adları korur", () => {
  assert.equal(duzMetin("**k** boyutlu [min-heap](/topics/ds-heap/), `push` ve A*"), "k boyutlu min-heap, push ve A*");
});

test("hiçbir konu özetinde Markdown işareti kalmaz", () => {
  for (const t of loadTopics()) assert.doesNotMatch(duzMetin(t.summary), /\*\*|`|\]\(/, t.id);
});
