import assert from "node:assert/strict";

type Interval = [start: number, end: number];

// Uç uca değenler de birleşir. O(n log n)
function merge(intervals: Interval[]): Interval[] {
  const out: Interval[] = [];
  for (const [start, end] of [...intervals].sort((a, b) => a[0] - b[0])) {
    const last = out[out.length - 1];
    if (last && start <= last[1]) last[1] = Math.max(last[1], end); // içteki interval kısaltmasın
    else out.push([start, end]); // kopya: girdi bozulmaz
  }
  return out;
}

// Sıralı ve çakışmayan listeye ekleme. O(n)
function insert(sorted: Interval[], [start, end]: Interval): Interval[] {
  const before = sorted.filter((x) => x[1] < start);
  const after = sorted.filter((x) => x[0] > end);
  for (const x of sorted.slice(before.length, sorted.length - after.length)) {
    start = Math.min(start, x[0]);
    end = Math.max(end, x[1]);
  }
  return [...before, [start, end], ...after];
}

// Aynı anda en fazla kaç interval açık? (kaç oda gerekir) O(n log n)
function maxOverlap(intervals: Interval[]): number {
  const starts = intervals.map((x) => x[0]).sort((a, b) => a - b);
  const ends = intervals.map((x) => x[1]).sort((a, b) => a - b);
  let best = 0;
  let ended = 0;
  starts.forEach((s, i) => {
    while (ends[ended] <= s) ended++; // aynı saatte önce bitiş
    best = Math.max(best, i + 1 - ended);
  });
  return best;
}

// --- deneme ---
const meetings: Interval[] = [[9, 10], [13, 15], [9, 11], [14, 16]];
assert.deepEqual(merge(meetings), [[9, 11], [13, 16]]);
assert.deepEqual(meetings[0], [9, 10]); // girdi bozulmadı
assert.deepEqual(merge([[1, 4], [2, 3], [5, 7], [6, 8], [8, 9]]), [[1, 4], [5, 9]]);
assert.deepEqual(merge([]), []);

assert.deepEqual(insert([[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], [4, 8]), [[1, 2], [3, 10], [12, 16]]);
assert.deepEqual(insert([], [4, 8]), [[4, 8]]);
assert.deepEqual(insert([[5, 6]], [1, 2]), [[1, 2], [5, 6]]);

assert.equal(maxOverlap(meetings), 2);
assert.equal(maxOverlap([[9, 10], [10, 11]]), 1); // oda boşaldı
assert.equal(maxOverlap([]), 0);
console.log("tamam");
