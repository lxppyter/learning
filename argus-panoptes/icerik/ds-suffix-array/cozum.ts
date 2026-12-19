import assert from "node:assert/strict";

// Suffix'lerin başlangıç yerleri, alfabetik sırada. O(n log² n)
function suffixArray(text: string): number[] {
  const n = text.length;
  const order = Array.from({ length: n }, (_, i) => i);
  let rank = order.map((i) => text.charCodeAt(i));
  for (let k = 1; ; k *= 2) {
    // İlk 2k harfe göre karşılaştır: kendi numarası, sonra k ilerinin numarası
    const second = (i: number) => rank[i + k] ?? -1; // metin bittiyse en küçük
    const compare = (a: number, b: number) => rank[a] - rank[b] || second(a) - second(b);
    order.sort(compare);
    const next = new Array<number>(n).fill(0);
    for (let i = 1; i < n; i++) {
      next[order[i]] = next[order[i - 1]] + (compare(order[i - 1], order[i]) < 0 ? 1 : 0);
    }
    rank = next;
    if (n === 0 || rank[order[n - 1]] === n - 1) return order; // bütün numaralar farklı
  }
}

// lcp[i]: sıradaki i'nci suffix ile bir öncekinin ortak başı. O(n)
function lcpArray(text: string, order: number[]): number[] {
  const rank = new Array<number>(order.length);
  order.forEach((start, i) => (rank[start] = i));
  const lcp = new Array<number>(order.length).fill(0);
  let same = 0;
  for (let i = 0; i < text.length; i++) {
    if (rank[i] === 0) {
      same = 0;
      continue;
    }
    const before = order[rank[i] - 1];
    while (i + same < text.length && text[i + same] === text[before + same]) same++;
    lcp[rank[i]] = same;
    if (same > 0) same--; // bir sonraki suffix en az bu kadar ortak
  }
  return lcp;
}

// Koşula uyan ilk suffix'in sırası
function first(order: number[], test: (start: number) => boolean): number {
  let lo = 0;
  let hi = order.length;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (test(order[mid])) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}

// word metinde kaç kez geçiyor? O(m log n)
function count(text: string, order: number[], word: string): number {
  const head = (start: number) => text.slice(start, start + word.length);
  return first(order, (s) => head(s) > word) - first(order, (s) => head(s) >= word);
}

// En az iki kez geçen en uzun parça
function longestRepeat(text: string): string {
  const order = suffixArray(text);
  const lcp = lcpArray(text, order);
  const best = Math.max(0, ...lcp);
  const start = order[lcp.indexOf(best)] ?? 0;
  return text.slice(start, start + best);
}

// --- deneme ---
const order = suffixArray("banana");
assert.deepEqual(order, [5, 3, 1, 0, 4, 2]);
assert.deepEqual(lcpArray("banana", order), [0, 1, 3, 0, 0, 2]);
assert.equal(count("banana", order, "ana"), 2);
assert.equal(count("banana", order, "nan"), 1);
assert.equal(count("banana", order, "x"), 0);
assert.equal(longestRepeat("banana"), "ana");
assert.equal(longestRepeat("abc"), "");
assert.equal(longestRepeat(""), "");

const text = Array.from({ length: 400 }, (_, i) => "ab"[((i * i * 7) % 13) % 2]).join("");
const slow = Array.from(text, (_, i) => i).sort((a, b) => (text.slice(a) < text.slice(b) ? -1 : 1));
assert.deepEqual(suffixArray(text), slow); // doğrudan sıralamayla aynı
console.log("tamam");
