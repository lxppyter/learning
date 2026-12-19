// The guide sends the reader to topics, so every path must end somewhere real.
import { test } from "node:test";
import assert from "node:assert/strict";
import { loadTopics } from "../scripts/icerik.mjs";
import { adimlar, adresCoz, adresYaz, ILK, REHBER, sonucMu } from "./rehber.ts";

const ids = new Set(loadTopics().map((t) => t.id));

test("her seçenek var olan bir soruya ya da sonuca gider", () => {
  for (const [id, node] of Object.entries(REHBER)) {
    if (sonucMu(node)) continue;
    assert.ok(node.secenekler.length >= 2, `${id}: en az iki seçenek olmalı`);
    for (const s of node.secenekler) assert.ok(REHBER[s.git], `${id} → ${s.git} yok`);
  }
});

test("her sonuç var olan konulara bağlanır", () => {
  for (const [id, node] of Object.entries(REHBER)) {
    if (!sonucMu(node)) continue;
    assert.ok(node.konular.length > 0, `${id}: konu yok`);
    for (const k of node.konular) assert.ok(ids.has(k), `${id} → ${k} konusu yok`);
  }
});

test("bütün düğümlere ilk sorudan ulaşılır ve rehber döngüye girmez", () => {
  const seen = new Set();
  const walk = (id, path) => {
    assert.ok(!path.includes(id), `döngü: ${[...path, id].join(" → ")}`);
    seen.add(id);
    const node = REHBER[id];
    if (!sonucMu(node)) for (const s of node.secenekler) walk(s.git, [...path, id]);
  };
  walk(ILK, []);
  assert.deepEqual(Object.keys(REHBER).filter((id) => !seen.has(id)), []);
});

test("adres, verilen cevapları saklar", () => {
  assert.deepEqual(adresCoz(adresYaz([0, 1, 2])), [0, 1, 2]);
  assert.deepEqual(adresCoz(""), []);
  const { verilen, simdi } = adimlar([0, 0]);
  assert.equal(verilen.length, 2);
  assert.equal(verilen[0].id, ILK);
  assert.equal(simdi, REHBER[verilen[1].id].secenekler[0].git);
});

test("bozuk adreste geçerli yere kadar gidilir", () => {
  assert.deepEqual(adresCoz("#saçma"), []);
  assert.equal(adimlar([99]).simdi, ILK);
  assert.equal(adimlar([0, 99]).verilen.length, 1);
});
