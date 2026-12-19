import assert from "node:assert/strict";

class BNode {
  keys: number[] = [];
  children: BNode[] = []; // yaprakta boş
  get isLeaf(): boolean {
    return this.children.length === 0;
  }
}

// Minimum derece t: her node'da (kök hariç) t-1 ile 2t-1 arası anahtar.
// Ekleme ve arama var; silme, node birleştirme gerektirdiği için burada yok.
class BTree {
  root = new BNode();
  private t: number;

  constructor(t = 2) {
    this.t = t;
  }

  // Node içinde key'den küçük olmayan ilk konum (binary search).
  private position(n: BNode, key: number): number {
    let lo = 0;
    let hi = n.keys.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (n.keys[mid] < key) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  }

  // O(log n); okunan node sayısı ağacın yüksekliği kadar.
  has(key: number): boolean {
    let n = this.root;
    while (true) {
      const i = this.position(n, key);
      if (n.keys[i] === key) return true;
      if (n.isLeaf) return false;
      n = n.children[i];
    }
  }

  // Dolu olan i'inci çocuğu böler: ortadaki anahtar yukarı çıkar.
  private splitChild(parent: BNode, i: number): void {
    const left = parent.children[i];
    const right = new BNode();
    right.keys = left.keys.splice(this.t); // sağ yarı
    const middle = left.keys.pop()!;
    if (!left.isLeaf) right.children = left.children.splice(this.t);
    parent.keys.splice(i, 0, middle);
    parent.children.splice(i + 1, 0, right);
  }

  insert(key: number): boolean {
    if (this.has(key)) return false;
    const full = 2 * this.t - 1;
    if (this.root.keys.length === full) {
      const newRoot = new BNode(); // ağaç yalnızca buradan uzar
      newRoot.children.push(this.root);
      this.root = newRoot;
      this.splitChild(newRoot, 0);
    }
    let n = this.root;
    while (!n.isLeaf) {
      let i = this.position(n, key);
      if (n.children[i].keys.length === full) {
        this.splitChild(n, i); // inmeden önce yer aç
        if (key > n.keys[i]) i++;
      }
      n = n.children[i];
    }
    n.keys.splice(this.position(n, key), 0, key);
    return true;
  }

  // Sıralı gezinme.
  keys(n: BNode = this.root): number[] {
    if (n.isLeaf) return [...n.keys];
    const out: number[] = [];
    n.children.forEach((c, i) => {
      out.push(...this.keys(c));
      if (i < n.keys.length) out.push(n.keys[i]);
    });
    return out;
  }

  height(): number {
    let h = 1;
    for (let n = this.root; !n.isLeaf; n = n.children[0]) h++;
    return h;
  }
}

// Bütün yapraklar aynı derinlikte mi ve anahtar sayıları kurala uyuyor mu?
function isValid(n: BNode, t: number, depth: number, isRoot = true): boolean {
  if (n.keys.length > 2 * t - 1 || (!isRoot && n.keys.length < t - 1)) return false;
  if (n.isLeaf) return depth === 1;
  return n.children.length === n.keys.length + 1 && n.children.every((c) => isValid(c, t, depth - 1, false));
}

// --- deneme ---
const b = new BTree(2);
for (const k of [10, 20, 5, 6, 12, 30, 7, 17]) b.insert(k);
assert.deepEqual(b.keys(), [5, 6, 7, 10, 12, 17, 20, 30]);
assert.equal(b.has(12), true);
assert.equal(b.has(13), false);
assert.equal(b.insert(12), false); // tekrar yok

for (const t of [2, 3, 50]) {
  const big = new BTree(t);
  for (let i = 0; i < 5000; i++) big.insert((i * 7919) % 5000); // karışık sıra
  assert.equal(isValid(big.root, t, big.height()), true);
  assert.deepEqual(big.keys(), Array.from({ length: 5000 }, (_, i) => i));
}
const wide = new BTree(50);
for (let i = 0; i < 5000; i++) wide.insert(i);
assert.ok(wide.height() <= 3); // geniş node, alçak ağaç
console.log("tamam");
