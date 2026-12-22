import { test } from "node:test";
import assert from "node:assert/strict";
import { katla, basliklardaAra } from "./arama.ts";

const ilk = (q, s) => basliklardaAra(q, s)[0];

test("katla lower-cases with Turkish rules and drops Turkish letters to ASCII", () => {
  assert.equal(katla("ŞİŞME"), "sisme");
  assert.equal(katla("Önbellek Işık Ğ Ü Ç"), "onbellek isik g u c");
});

test("an empty query finds nothing", () => {
  assert.deepEqual(basliklardaAra(""), []);
  assert.deepEqual(basliklardaAra("   "), []);
});

test("a lesson number goes straight to that lesson", () => {
  const h = ilk("2.8");
  assert.equal(h.no, "2.8");
  assert.equal(h.adres, "/ag-ve-api/api-tasarimi/");
  assert.equal(h.seviye, "junior");
  assert.equal(h.yer, "Aşama 2 · Ağ ve API");
});

test("a stage number lists that stage's lessons", () => {
  const h = basliklardaAra("7.", undefined, 20);
  assert.ok(h.length >= 12);
  assert.ok(h.every((x) => x.no.startsWith("7.")));
});

test("Turkish letters are optional in the query", () => {
  assert.equal(ilk("sifreleme").no, "5.11");
  assert.equal(ilk("ŞİFRELEME").no, "5.11");
});

test("every word of the query must match, and the best match comes first", () => {
  assert.equal(ilk("cache tutarlılığı").no, "8.12");
  assert.deepEqual(basliklardaAra("raft zzzz"), []);
});

test("both the lesson and its paper guide are found, in learning order", () => {
  const h = basliklardaAra("raft").map((x) => x.no);
  assert.deepEqual(h.slice(0, 2), ["8.7", "9.25"]);
});

test("a typo in a long word is forgiven", () => {
  assert.equal(ilk("consitent").no, "4.6");
  assert.equal(ilk("rezervasyno").no, "7.8");
});

test("short words must match exactly, so noise stays out", () => {
  assert.deepEqual(basliklardaAra("qqq"), []);
});

test("only written lessons are shown when a list is given", () => {
  assert.deepEqual(basliklardaAra("raft", new Set(["dagitik-sistemler/raft"])).map((x) => x.no), ["8.7"]);
});

test("at most eight results by default", () => {
  assert.equal(basliklardaAra("a").length <= 8, true);
});

test("Turkish words find lessons whose titles use the English term", () => {
  assert.equal(ilk("önbellek").no, "3.4");
  assert.equal(ilk("yük dengeleyici").no, "3.2");
  assert.equal(ilk("parçalama").no, "4.5");
  assert.equal(ilk("hız sınırlayıcı").no, "6.4");
});

test("an English title word still ranks above a Turkish synonym", () => {
  assert.equal(ilk("cache").no, "3.4");
});
