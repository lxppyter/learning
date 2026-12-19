import assert from "node:assert/strict";

// Array tabanlı min-heap. i'nin child'ları 2i+1 ve 2i+2, parent'ı (i-1)/2.
class MinHeap {
  private a: number[];

  // Verilen array'den O(n)'de heap kurar (heapify).
  constructor(items: number[] = []) {
    this.a = [...items];
    for (let i = Math.floor(this.a.length / 2) - 1; i >= 0; i--) this.siftDown(i);
  }

  get size(): number {
    return this.a.length;
  }

  // O(1)
  peek(): number | undefined {
    return this.a[0];
  }

  // O(log n): sona koy, parent'ından küçük olduğu sürece yukarı kaydır.
  push(x: number): void {
    this.a.push(x);
    let i = this.a.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.a[p] <= this.a[i]) break;
      [this.a[p], this.a[i]] = [this.a[i], this.a[p]];
      i = p;
    }
  }

  // O(log n): root'u al, son elemanı root'a taşı, aşağı kaydır.
  pop(): number | undefined {
    if (this.a.length === 0) return undefined;
    const top = this.a[0];
    const last = this.a.pop()!;
    if (this.a.length > 0) {
      this.a[0] = last;
      this.siftDown(0);
    }
    return top;
  }

  // Child'larının küçüğünden büyük olduğu sürece onunla yer değiştir.
  private siftDown(i: number): void {
    const n = this.a.length;
    while (true) {
      const l = 2 * i + 1;
      const r = l + 1;
      let smallest = i;
      if (l < n && this.a[l] < this.a[smallest]) smallest = l;
      if (r < n && this.a[r] < this.a[smallest]) smallest = r;
      if (smallest === i) return;
      [this.a[i], this.a[smallest]] = [this.a[smallest], this.a[i]];
      i = smallest;
    }
  }

  toArray(): number[] {
    return [...this.a];
  }
}

// En büyük k sayı: k boyutlu min-heap, O(n log k).
function topK(nums: number[], k: number): number[] {
  const h = new MinHeap();
  for (const x of nums) {
    h.push(x);
    if (h.size > k) h.pop();
  }
  const out: number[] = [];
  while (h.size > 0) out.push(h.pop()!);
  return out.reverse();
}

// --- deneme ---
const h = new MinHeap();
for (const x of [5, 3, 8, 1]) h.push(x);
assert.deepEqual(h.toArray(), [1, 3, 8, 5]); // dersteki soru

const built = new MinHeap([9, 4, 7, 1, 8, 2, 6]);
const drained: number[] = [];
while (built.size > 0) drained.push(built.pop()!);
assert.deepEqual(drained, [1, 2, 4, 6, 7, 8, 9]);
assert.equal(built.pop(), undefined);

assert.deepEqual(topK([3, 1, 9, 4, 7, 2, 8], 3), [9, 8, 7]);
console.log("tamam");
