import { test } from "node:test";
import assert from "node:assert/strict";
import { ASAMALAR, KAYNAKLAR, tumDersler, dersAdresi, seviyeSayilari, kontrolEt, dersBul, komsular } from "./mufredat.ts";

const SEVIYELER = ["junior", "mid", "senior"];

test("there are nine stages, each with lessons", () => {
  assert.equal(ASAMALAR.length, 9);
  for (const a of ASAMALAR) assert.ok(a.dersler.length > 0, a.slug);
});

test("stage and lesson slugs are lowercase ASCII words joined by hyphens", () => {
  for (const a of ASAMALAR) {
    assert.match(a.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/, a.slug);
    for (const d of a.dersler) assert.match(d.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/, d.slug);
  }
});

test("stage slugs are unique and lesson slugs are unique within the site", () => {
  const asama = ASAMALAR.map((a) => a.slug);
  assert.equal(new Set(asama).size, asama.length);
  const ders = tumDersler().map((d) => d.ders.slug);
  assert.equal(new Set(ders).size, ders.length);
});

test("every lesson has a known level and only known sources", () => {
  for (const { ders } of tumDersler()) {
    assert.ok(SEVIYELER.includes(ders.seviye), ders.slug);
    assert.ok(ders.kaynaklar.length > 0, ders.slug);
    for (const k of ders.kaynaklar) assert.ok(k in KAYNAKLAR, `${ders.slug}: ${k}`);
  }
});

test("tumDersler keeps the learning order and numbers lessons within a stage", () => {
  const all = tumDersler();
  assert.equal(all[0].asama.slug, ASAMALAR[0].slug);
  assert.equal(all[0].no, "1.1");
  assert.equal(all.at(-1).asama.slug, ASAMALAR.at(-1).slug);
  const second = all.find((x) => x.asama.slug === ASAMALAR[1].slug);
  assert.equal(second.no, "2.1");
});

test("dersAdresi is /<stage>/<lesson>/", () => {
  const { asama, ders } = tumDersler()[0];
  assert.equal(dersAdresi(asama.slug, ders.slug), `/${asama.slug}/${ders.slug}/`);
});

test("seviyeSayilari counts every lesson once", () => {
  const c = seviyeSayilari();
  assert.equal(c.junior + c.mid + c.senior, tumDersler().length);
  assert.ok(c.junior > 0 && c.mid > 0 && c.senior > 0);
});

test("kontrolEt passes when only some lessons are written", () => {
  const { asama, ders } = tumDersler()[0];
  assert.doesNotThrow(() => kontrolEt([`${asama.slug}/${ders.slug}`]));
  assert.doesNotThrow(() => kontrolEt([]));
});

test("kontrolEt reports a page that is not in the curriculum", () => {
  assert.throws(() => kontrolEt(["temeller/olmayan-ders"]), /temeller\/olmayan-ders/);
});

test("dersBul finds a lesson by its slug with its stage and number", () => {
  const k = dersBul("dns");
  assert.equal(k.asama.slug, "ag-ve-api");
  assert.equal(k.no, "2.2");
  assert.equal(k.ders.baslik, "DNS");
  assert.equal(dersBul("yok-boyle-ders"), undefined);
});

test("komsular gives the lessons before and after in learning order", () => {
  const first = komsular("sistem-tasarimi-nedir");
  assert.equal(first.onceki, undefined);
  assert.equal(first.sonraki.ders.slug, "performans-ve-olcek");
  const last = tumDersler().at(-1).ders.slug;
  assert.equal(komsular(last).sonraki, undefined);
});

test("komsular crosses from the last lesson of a stage to the next stage", () => {
  const lastOfFirst = ASAMALAR[0].dersler.at(-1).slug;
  assert.equal(komsular(lastOfFirst).sonraki.asama.slug, ASAMALAR[1].slug);
});
