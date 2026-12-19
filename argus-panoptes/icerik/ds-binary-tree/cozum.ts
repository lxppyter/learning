import assert from "node:assert/strict";

class TreeNode {
  val: number;
  left: TreeNode | null = null;
  right: TreeNode | null = null;
  constructor(val: number) {
    this.val = val;
  }
}

// Seviye seviye yazılmış array'den tree kurar: [1, 2, 3, null, 4].
function fromLevelOrder(values: (number | null)[]): TreeNode | null {
  if (values.length === 0 || values[0] === null) return null;
  const root = new TreeNode(values[0]);
  const queue: TreeNode[] = [root];
  let head = 0; // shift() O(n) olduğu için index ile ilerliyoruz
  let i = 1;
  while (i < values.length) {
    const node = queue[head++];
    const l = values[i++];
    if (l !== null && l !== undefined) queue.push((node.left = new TreeNode(l)));
    const r = values[i++];
    if (r !== null && r !== undefined) queue.push((node.right = new TreeNode(r)));
  }
  return root;
}

// O(n): her node bir kez.
function size(t: TreeNode | null): number {
  return t === null ? 0 : 1 + size(t.left) + size(t.right);
}

// Root'tan en uzak leaf'e kadar node sayısı. Boş tree 0.
function height(t: TreeNode | null): number {
  return t === null ? 0 : 1 + Math.max(height(t.left), height(t.right));
}

function countLeaves(t: TreeNode | null): number {
  if (t === null) return 0;
  if (t.left === null && t.right === null) return 1;
  return countLeaves(t.left) + countLeaves(t.right);
}

// Tree'yi yerinde aynalar: her node'da sol ve sağ yer değiştirir.
function mirror(t: TreeNode | null): TreeNode | null {
  if (t === null) return null;
  const left = t.left;
  t.left = mirror(t.right);
  t.right = mirror(left);
  return t;
}

// Test için: tree'yi tekrar seviye seviye array'e çevirir, sondaki null'ları atar.
function toLevelOrder(root: TreeNode | null): (number | null)[] {
  const out: (number | null)[] = [];
  const queue: (TreeNode | null)[] = [root];
  for (let head = 0; head < queue.length; head++) {
    const n = queue[head];
    out.push(n ? n.val : null);
    if (n) queue.push(n.left, n.right);
  }
  while (out.length && out[out.length - 1] === null) out.pop();
  return out;
}

// --- deneme ---
const t = fromLevelOrder([1, 2, 3, 4, 5, null, 6]);
assert.equal(size(t), 6);
assert.equal(height(t), 3);
assert.equal(countLeaves(t), 3);
assert.deepEqual(toLevelOrder(mirror(t)), [1, 3, 2, 6, null, 5, 4]);

const chain = fromLevelOrder([1, null, 2, null, 3]);
assert.equal(height(chain), 3);
assert.equal(size(null), 0);
assert.equal(height(null), 0);
console.log("tamam");
