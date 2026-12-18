import { test } from "node:test";
import assert from "node:assert/strict";
import { yerlesim, HUCRE, KUTU } from "./diyagram.ts";

const iki = {
  kutular: [
    { id: "a", ad: "İstemci", x: 0, y: 0 },
    { id: "b", ad: "Sunucu", x: 2, y: 0 },
  ],
  oklar: [{ den: "a", e: "b" }],
};

test("boxes sit in grid cells, centred in each cell", () => {
  const y = yerlesim(iki);
  const b = y.kutular.find((k) => k.id === "b");
  assert.equal(b.cx, 2 * HUCRE.g + HUCRE.g / 2);
  assert.equal(b.cy, HUCRE.y / 2);
  assert.equal(b.w, KUTU.g);
});

test("the drawing is exactly as large as the cells used", () => {
  const y = yerlesim(iki);
  assert.equal(y.genislik, 3 * HUCRE.g);
  assert.equal(y.yukseklik, 1 * HUCRE.y);
});

test("an arrow runs from the edge of one box to the edge of the other", () => {
  const y = yerlesim(iki);
  const [o] = y.oklar;
  const a = y.kutular[0], b = y.kutular[1];
  assert.equal(o.x1, a.cx + a.w / 2);
  assert.equal(o.x2, b.cx - b.w / 2);
  assert.equal(o.y1, a.cy);
  assert.equal(o.y2, b.cy);
});

test("a vertical arrow leaves from the bottom and enters at the top", () => {
  const y = yerlesim({
    kutular: [{ id: "a", ad: "A", x: 0, y: 0 }, { id: "b", ad: "B", x: 0, y: 1 }],
    oklar: [{ den: "a", e: "b" }],
  });
  const [o] = y.oklar;
  assert.equal(o.y1, y.kutular[0].cy + KUTU.y / 2);
  assert.equal(o.y2, y.kutular[1].cy - KUTU.y / 2);
});

test("a diagonal arrow ends on the box border, not inside it", () => {
  const y = yerlesim({
    kutular: [{ id: "a", ad: "A", x: 0, y: 0 }, { id: "b", ad: "B", x: 1, y: 2 }],
    oklar: [{ den: "a", e: "b" }],
  });
  const [o] = y.oklar;
  const b = y.kutular[1];
  const onBorder =
    Math.abs(Math.abs(o.x2 - b.cx) - b.w / 2) < 1e-6 || Math.abs(Math.abs(o.y2 - b.cy) - b.h / 2) < 1e-6;
  assert.ok(onBorder);
  assert.ok(Math.abs(o.x2 - b.cx) <= b.w / 2 + 1e-6 && Math.abs(o.y2 - b.cy) <= b.h / 2 + 1e-6);
});

test("an arrow to an unknown box is reported with its name", () => {
  assert.throws(() => yerlesim({ kutular: iki.kutular, oklar: [{ den: "a", e: "yok" }] }), /yok/);
});

test("two boxes in the same cell are reported", () => {
  assert.throws(
    () => yerlesim({ kutular: [{ id: "a", ad: "A", x: 0, y: 0 }, { id: "b", ad: "B", x: 0, y: 0 }], oklar: [] }),
    /aynı hücre/,
  );
});

test("a group frame surrounds all of its boxes with room for its label", () => {
  const y = yerlesim({
    kutular: [{ id: "a", ad: "A", x: 1, y: 0 }, { id: "b", ad: "B", x: 2, y: 0 }],
    oklar: [],
    gruplar: [{ ad: "Tek makine", kutular: ["a", "b"] }],
  });
  const [g] = y.gruplar;
  for (const k of y.kutular) {
    assert.ok(g.x < k.cx - k.w / 2 && g.x + g.w > k.cx + k.w / 2);
    assert.ok(g.y < k.cy - k.h / 2 - 10 && g.y + g.h > k.cy + k.h / 2);
  }
});

test("a group naming an unknown box is reported", () => {
  assert.throws(() => yerlesim({ kutular: iki.kutular, oklar: [], gruplar: [{ ad: "G", kutular: ["zz"] }] }), /zz/);
});
