import { test } from "node:test";
import assert from "node:assert/strict";
import { katla } from "./katla.ts";

test("Türkçe harfleri ve büyük İ'yi katlar", () => {
  assert.equal(katla("İkili Arama Ağacı"), "ikili arama agaci");
  assert.equal(katla("IŞIK"), "isik");
});

test("noktalamayı boşluğa çevirir ama A* gibi adları korur", () => {
  assert.equal(katla("Top 'K' Elements"), "top k elements");
  assert.equal(katla("A* Algoritması"), "a* algoritmasi");
});
