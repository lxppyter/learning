import assert from "node:assert/strict";

interface TreeNode {
  val: number;
  left?: TreeNode;
  right?: TreeNode;
}

function preorder(n: TreeNode | undefined, out: number[] = []): number[] {
  if (n) {
    out.push(n.val);
    preorder(n.left, out);
    preorder(n.right, out);
  }
  return out;
}

function inorder(n: TreeNode | undefined, out: number[] = []): number[] {
  if (n) {
    inorder(n.left, out);
    out.push(n.val);
    inorder(n.right, out);
  }
  return out;
}

function postorder(n: TreeNode | undefined, out: number[] = []): number[] {
  if (n) {
    postorder(n.left, out);
    postorder(n.right, out);
    out.push(n.val);
  }
  return out;
}

// Recursion yok: çok derin tree'de de çalışır.
function inorderIterative(root?: TreeNode): number[] {
  const out: number[] = [];
  const stack: TreeNode[] = [];
  let n = root;
  while (n || stack.length > 0) {
    while (n) {
      stack.push(n); // gidebildiğin kadar sola
      n = n.left;
    }
    const top = stack.pop()!;
    out.push(top.val);
    n = top.right;
  }
  return out;
}

// Katları ayrı ayrı döndürür.
function levelOrder(root?: TreeNode): number[][] {
  const levels: number[][] = [];
  let level = root ? [root] : [];
  while (level.length > 0) {
    levels.push(level.map((n) => n.val));
    level = level.flatMap((n) => [n.left, n.right].filter((c) => c !== undefined));
  }
  return levels;
}

// --- deneme ---
const leaf = (val: number): TreeNode => ({ val });
const root: TreeNode = {
  val: 4,
  left: { val: 2, left: leaf(1), right: leaf(3) },
  right: { val: 6, left: leaf(5), right: leaf(7) },
};
assert.deepEqual(preorder(root), [4, 2, 1, 3, 6, 5, 7]);
assert.deepEqual(inorder(root), [1, 2, 3, 4, 5, 6, 7]);
assert.deepEqual(postorder(root), [1, 3, 2, 5, 7, 6, 4]);
assert.deepEqual(inorderIterative(root), [1, 2, 3, 4, 5, 6, 7]);
assert.deepEqual(levelOrder(root), [[4], [2, 6], [1, 3, 5, 7]]);
assert.deepEqual(levelOrder(undefined), []);
assert.deepEqual(inorderIterative(undefined), []);

// 100.000 derinlikte zincir: recursion taşardı, döngü taşmaz.
let chain: TreeNode | undefined;
for (let i = 100_000; i > 0; i--) chain = { val: i, right: chain };
assert.equal(inorderIterative(chain).length, 100_000);
console.log("tamam");
