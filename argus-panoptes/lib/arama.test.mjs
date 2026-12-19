// The search box must find topics by their Turkish names too, because the
// titles keep the English terms.
import test from "node:test";
import assert from "node:assert/strict";
import { loadTopics } from "../scripts/icerik.mjs";
import { aramaMetni, uyar } from "./arama.ts";

const topics = loadTopics().map((t) => ({ id: t.id, text: aramaMetni(t) }));
const find = (q) => topics.filter((t) => uyar(t.text, q)).map((t) => t.id);

const EXPECTED = {
  "kayan pencere": "pattern-sliding-window",
  "yığın": "ds-stack",
  "kuyruk": "ds-queue",
  "bağlı liste": "ds-linked-list",
  "İKİLİ ARAMA": "algo-binary-search",
  "açgözlü": "pattern-greedy",
  "geri izleme": "pattern-backtracking",
  "dinamik programlama": "algo-dp-climbing-stairs",
  "en kısa yol": "algo-dijkstra",
  "onbellek": "ds-lru-cache",
  "a*": "algo-astar",
  "bst": "ds-tree",
};
for (const [q, id] of Object.entries(EXPECTED)) {
  test(`"${q}" aramasında ${id} çıkar`, () => assert.ok(find(q).includes(id), find(q).join(", ")));
}

test("boş arama hepsini, anlamsız arama hiçbirini gösterir", () => {
  assert.equal(find("  ").length, topics.length);
  assert.deepEqual(find("zzzz"), []);
});
