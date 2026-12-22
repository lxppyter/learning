import assert from "node:assert/strict";

class AVLNode {
  val: number;
  height = 1; // saklanmazsa her denge kontrolü O(n) olurdu
  left: AVLNode | null = null;
  right: AVLNode | null = null;
  constructor(val: number) {
    this.val = val;
  }
}

const h = (n: AVLNode | null): number => (n === null ? 0 : n.height);
const balance = (n: AVLNode): number => h(n.left) - h(n.right);
const update = (n: AVLNode): void => {
  n.height = 1 + Math.max(h(n.left), h(n.right));
};

// y'nin sol child'ı x yukarı çıkar. Yeni root'u döndürür.
function rotateRight(y: AVLNode): AVLNode {
  const x = y.left!;
  y.left = x.right; // arada kalan subtree
  x.right = y;
  update(y); // önce aşağı inen
  update(x); // sonra yukarı çıkan
  return x;
}

function rotateLeft(x: AVLNode): AVLNode {
  const y = x.right!;
  x.right = y.left;
  y.left = x;
  update(x);
  update(y);
  return y;
}

// Dört durumu düzeltir ve subtree'nin yeni root'unu döndürür.
function rebalance(n: AVLNode): AVLNode {
  update(n);
  if (balance(n) > 1) {
    if (balance(n.left!) < 0) n.left = rotateLeft(n.left!); // Sol-Sağ: önce düzleştir
    return rotateRight(n);
  }
  if (balance(n) < -1) {
    if (balance(n.right!) > 0) n.right = rotateRight(n.right!); // Sağ-Sol
    return rotateLeft(n);
  }
  return n;
}

// O(log n)
function insert(n: AVLNode | null, val: number): AVLNode {
  if (n === null) return new AVLNode(val);
  if (val < n.val) n.left = insert(n.left, val);
  else if (val > n.val) n.right = insert(n.right, val);
  return rebalance(n);
}

// O(log n)
function remove(n: AVLNode | null, val: number): AVLNode | null {
  if (n === null) return null;
  if (val < n.val) n.left = remove(n.left, val);
  else if (val > n.val) n.right = remove(n.right, val);
  else {
    if (n.left === null) return n.right;
    if (n.right === null) return n.left;
    let succ = n.right;
    while (succ.left !== null) succ = succ.left;
    n.val = succ.val;
    n.right = remove(n.right, succ.val);
  }
  return rebalance(n);
}

function inorder(n: AVLNode | null): number[] {
  return n === null ? [] : [...inorder(n.left), n.val, ...inorder(n.right)];
}

function isBalanced(n: AVLNode | null): boolean {
  return n === null || (Math.abs(balance(n)) <= 1 && isBalanced(n.left) && isBalanced(n.right));
}

// --- deneme: dersteki tablo ---
let root: AVLNode | null = null;
for (const v of [10, 20, 30, 40, 50, 25]) root = insert(root, v);
assert.equal(root?.val, 30);
assert.equal(root?.height, 3);
assert.deepEqual(inorder(root), [10, 20, 25, 30, 40, 50]);

let zigzag: AVLNode | null = null;
for (const v of [30, 10, 20]) zigzag = insert(zigzag, v);
assert.equal(zigzag?.val, 20);

let big: AVLNode | null = null;
for (let i = 1; i <= 1000; i++) big = insert(big, i); // sıralı girdi
assert.ok(h(big) <= 14); // 1,44 × log2(1000)
for (let i = 1; i <= 1000; i += 2) {
  big = remove(big, i);
  assert.ok(isBalanced(big));
}
assert.equal(inorder(big).length, 500);
console.log("tamam");
