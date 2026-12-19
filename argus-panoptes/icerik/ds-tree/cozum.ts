import assert from "node:assert/strict";

class BSTNode {
  val: number;
  left: BSTNode | null = null;
  right: BSTNode | null = null;
  constructor(val: number) {
    this.val = val;
  }
}

// Tekrar eden değerleri kabul etmeyen binary search tree.
class BST {
  root: BSTNode | null = null;

  // O(h): her adımda bir alt ağaç elenir.
  has(val: number): boolean {
    let n = this.root;
    while (n !== null) {
      if (val === n.val) return true;
      n = val < n.val ? n.left : n.right;
    }
    return false;
  }

  // O(h): aramayı yap, düştüğün boş yere koy.
  insert(val: number): void {
    const insertAt = (n: BSTNode | null): BSTNode => {
      if (n === null) return new BSTNode(val);
      if (val < n.val) n.left = insertAt(n.left);
      else if (val > n.val) n.right = insertAt(n.right);
      return n;
    };
    this.root = insertAt(this.root);
  }

  // O(h): yaprak, tek çocuk ve iki çocuk durumları.
  delete(val: number): void {
    const del = (n: BSTNode | null, v: number): BSTNode | null => {
      if (n === null) return null;
      if (v < n.val) n.left = del(n.left, v);
      else if (v > n.val) n.right = del(n.right, v);
      else {
        if (n.left === null) return n.right; // yaprak ya da yalnız sağ çocuk
        if (n.right === null) return n.left; // yalnız sol çocuk
        let succ = n.right; // iki çocuk: sağ alt ağacın en küçüğü
        while (succ.left !== null) succ = succ.left;
        n.val = succ.val;
        n.right = del(n.right, succ.val);
      }
      return n;
    };
    this.root = del(this.root, val);
  }

  // Inorder: sol, kendim, sağ → küçükten büyüğe.
  inorder(): number[] {
    const out: number[] = [];
    const walk = (n: BSTNode | null): void => {
      if (n === null) return;
      walk(n.left);
      out.push(n.val);
      walk(n.right);
    };
    walk(this.root);
    return out;
  }

  height(n: BSTNode | null = this.root): number {
    return n === null ? 0 : 1 + Math.max(this.height(n.left), this.height(n.right));
  }
}

// Sınırları aşağı taşıyarak doğrular: her node atalarından gelen aralıkta olmalı.
function isValidBST(n: BSTNode | null, lo = -Infinity, hi = Infinity): boolean {
  if (n === null) return true;
  if (n.val <= lo || n.val >= hi) return false;
  return isValidBST(n.left, lo, n.val) && isValidBST(n.right, n.val, hi);
}

// --- deneme ---
const t = new BST();
for (const v of [8, 3, 10, 1, 6, 14, 4, 7, 13]) t.insert(v);
assert.deepEqual(t.inorder(), [1, 3, 4, 6, 7, 8, 10, 13, 14]);
assert.equal(t.has(7), true);
assert.equal(t.has(5), false);
assert.equal(isValidBST(t.root), true);

t.delete(3); // iki çocuk: yerine 4 geçer
assert.equal(t.root?.left?.val, 4);
t.delete(14); // tek çocuk
t.delete(1); // yaprak
assert.deepEqual(t.inorder(), [4, 6, 7, 8, 10, 13]);
assert.equal(isValidBST(t.root), true);

// Yalnızca çocuklara bakan doğrulama bunu kaçırır: 4, 5'in sağ alt ağacında ama 5'ten küçük.
const bad = new BSTNode(5);
bad.right = new BSTNode(6);
bad.right.left = new BSTNode(4);
assert.equal(isValidBST(bad), false);

const sorted = new BST();
for (let i = 1; i <= 5; i++) sorted.insert(i);
assert.equal(sorted.height(), 5); // sıralı girdi: zincir
console.log("tamam");
