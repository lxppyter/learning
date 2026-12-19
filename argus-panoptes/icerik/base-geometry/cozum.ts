import assert from "node:assert/strict";

type Point = [x: number, y: number];

// a → b → c: pozitifse sola, negatifse sağa dönüş, 0 ise aynı doğru
const cross = (a: Point, b: Point, c: Point) =>
  (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);

// Aralıklar çakışıyor mu? (uçlar dahil)
const overlap = (a: number, b: number, c: number, d: number) =>
  Math.max(Math.min(a, b), Math.min(c, d)) <= Math.min(Math.max(a, b), Math.max(c, d));

// ab ve cd parçaları kesişiyor mu? Uçların değmesi de sayılır. O(1)
function segmentsMeet(a: Point, b: Point, c: Point, d: Point): boolean {
  const side = (p: Point, q: Point, r: Point) => Math.sign(cross(p, q, r));
  const [c1, d1, a1, b1] = [side(a, b, c), side(a, b, d), side(c, d, a), side(c, d, b)];
  if (c1 === 0 && d1 === 0) {
    return overlap(a[0], b[0], c[0], d[0]) && overlap(a[1], b[1], c[1], d[1]); // aynı doğru
  }
  return c1 !== d1 && a1 !== b1;
}

// Bütün noktaları saran şeklin köşeleri, saat yönünün tersine. O(n log n)
function convexHull(points: Point[]): Point[] {
  if (points.length < 3) return points;
  const sorted = points.toSorted((p, q) => p[0] - q[0] || p[1] - q[1]);
  const edge = (list: Point[]) => {
    const out: Point[] = [];
    for (const p of list) {
      // Sola dönmüyorsa ortadaki nokta içeride kalır
      while (out.length >= 2 && cross(out.at(-2)!, out.at(-1)!, p) <= 0) out.pop();
      out.push(p);
    }
    return out.slice(0, -1); // son nokta öbür kenarın başı
  };
  return [...edge(sorted), ...edge(sorted.toReversed())];
}

// Köşeleri sırayla verilen şeklin alanı. O(n)
function area(corners: Point[]): number {
  let twice = 0;
  corners.forEach(([x1, y1], i) => {
    const [x2, y2] = corners[(i + 1) % corners.length];
    twice += x1 * y2 - x2 * y1;
  });
  return Math.abs(twice) / 2;
}

// --- deneme ---
assert.equal(cross([0, 0], [4, 0], [2, 3]), 12); // sola
assert.equal(cross([0, 0], [2, 2], [5, 5]), 0); // aynı doğru

assert.equal(segmentsMeet([0, 0], [4, 4], [0, 4], [4, 0]), true);
assert.equal(segmentsMeet([0, 0], [1, 1], [0, 4], [4, 0]), false); // ulaşmıyor
assert.equal(segmentsMeet([0, 0], [4, 0], [2, 0], [2, 3]), true); // ucu değiyor
assert.equal(segmentsMeet([0, 0], [2, 0], [1, 0], [5, 0]), true); // üst üste
assert.equal(segmentsMeet([0, 0], [1, 0], [2, 0], [5, 0]), false); // aynı doğru, ayrı

const trees: Point[] = [[0, 0], [4, 0], [4, 3], [0, 3], [2, 1], [1, 2]];
assert.deepEqual(convexHull(trees), [[0, 0], [4, 0], [4, 3], [0, 3]]);
assert.deepEqual(convexHull([[1, 1], [0, 0], [2, 2]]), [[0, 0], [2, 2]]); // hepsi bir doğruda
assert.equal(area(convexHull(trees)), 12);
assert.equal(area([[0, 0], [0, 1], [1, 0]]), 0.5); // yön fark etmez
console.log("tamam");
