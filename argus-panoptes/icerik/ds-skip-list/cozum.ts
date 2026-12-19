import assert from "node:assert/strict";

const MAX_LEVEL = 16;

class SkipNode {
  val: number;
  next: (SkipNode | null)[]; // next[k]: k'inci kattaki sağ neighbor
  constructor(val: number, levels: number) {
    this.val = val;
    this.next = new Array<SkipNode | null>(levels).fill(null);
  }
}

class SkipList {
  private head = new SkipNode(-Infinity, MAX_LEVEL);
  private levels = 1;
  private seed = 2463534242;

  // xorshift: her çalıştırmada aynı array'i veren basit rastgele sayı üreteci.
  private coin(): boolean {
    let x = this.seed;
    x ^= x << 13;
    x ^= x >>> 17;
    x ^= x << 5;
    this.seed = x >>> 0;
    return (this.seed & 0x10000) !== 0;
  }

  // Her katta val'den küçük olan son node'u bulur. Ortalama O(log n).
  private findPrev(val: number): SkipNode[] {
    const update = new Array<SkipNode>(MAX_LEVEL).fill(this.head);
    let n = this.head;
    for (let k = this.levels - 1; k >= 0; k--) {
      while (n.next[k] !== null && n.next[k]!.val < val) n = n.next[k]!;
      update[k] = n; // bu kattan aşağı iniyoruz
    }
    return update;
  }

  has(val: number): boolean {
    return this.findPrev(val)[0].next[0]?.val === val;
  }

  insert(val: number): boolean {
    const update = this.findPrev(val);
    if (update[0].next[0]?.val === val) return false;
    let levels = 1;
    while (levels < MAX_LEVEL && this.coin()) levels++; // yazı gelene kadar yukarı
    this.levels = Math.max(this.levels, levels);
    const node = new SkipNode(val, levels);
    for (let k = 0; k < levels; k++) {
      node.next[k] = update[k].next[k];
      update[k].next[k] = node;
    }
    return true;
  }

  remove(val: number): boolean {
    const update = this.findPrev(val);
    const node = update[0].next[0];
    if (!node || node.val !== val) return false;
    for (let k = 0; k < node.next.length; k++) update[k].next[k] = node.next[k];
    while (this.levels > 1 && this.head.next[this.levels - 1] === null) this.levels--;
    return true;
  }

  // lo ≤ değer ≤ hi: başlangıcı bul, kat 0'da sağa yürü. O(log n + k)
  range(lo: number, hi: number): number[] {
    const out: number[] = [];
    let n = this.findPrev(lo)[0].next[0];
    while (n !== null && n.val <= hi) {
      out.push(n.val);
      n = n.next[0];
    }
    return out;
  }
}

// --- deneme ---
const s = new SkipList();
for (const v of [17, 3, 25, 9, 6, 26, 12, 19]) s.insert(v);
assert.deepEqual(s.range(0, 100), [3, 6, 9, 12, 17, 19, 25, 26]);
assert.equal(s.has(19), true);
assert.equal(s.has(20), false);
assert.equal(s.insert(19), false); // tekrar yok
assert.deepEqual(s.range(9, 19), [9, 12, 17, 19]);
assert.equal(s.remove(17), true);
assert.equal(s.remove(17), false);
assert.deepEqual(s.range(9, 19), [9, 12, 19]);

const big = new SkipList();
for (let i = 0; i < 10_000; i++) big.insert(i); // sıralı girdi sorun değil
for (let i = 0; i < 10_000; i += 2) assert.equal(big.remove(i), true);
assert.equal(big.range(0, 10_000).length, 5000);
assert.equal(big.has(4001) && !big.has(4000), true);
console.log("tamam");
