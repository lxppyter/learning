import assert from "node:assert/strict";

type Node = { value: number; left?: Node; right?: Node };

function insert(node: Node | undefined, value: number): Node {
  if (!node) return { value };
  if (value < node.value) node.left = insert(node.left, value);
  else if (value > node.value) node.right = insert(node.right, value);
  return node;
}

const tree = (...values: number[]) => values.reduce<Node | undefined>(insert, undefined);

// Binary search tree'yi küçükten büyüğe, istendikçe verir.
// next ortalama O(1), bellek O(yükseklik)
class TreeIterator implements IterableIterator<number> {
  private stack: Node[] = []; // sırasını bekleyenler, en küçüğü tepede

  constructor(root: Node | undefined) {
    this.pushLeft(root);
  }

  private pushLeft(node: Node | undefined): void {
    for (; node; node = node.left) this.stack.push(node);
  }

  next(): IteratorResult<number> {
    const node = this.stack.pop();
    if (!node) return { done: true, value: undefined };
    this.pushLeft(node.right);
    return { done: false, value: node.value };
  }

  [Symbol.iterator]() {
    return this; // for...of ve [...] ile kullanılabilsin
  }
}

// İki tree'de birden bulunan en küçük değer; yoksa null. Bulunca durur.
function firstCommon(a: Node | undefined, b: Node | undefined): number | null {
  const first = new TreeIterator(a);
  const second = new TreeIterator(b);
  let x = first.next();
  let y = second.next();
  while (!x.done && !y.done) {
    if (x.value === y.value) return x.value;
    if (x.value < y.value) x = first.next(); // küçük olan ilerler
    else y = second.next();
  }
  return null;
}

// --- deneme ---
const shop = tree(5, 2, 8, 1, 3, 9);
assert.deepEqual([...new TreeIterator(shop)], [1, 2, 3, 5, 8, 9]);
assert.deepEqual([...new TreeIterator(undefined)], []);

const it = new TreeIterator(shop);
assert.equal(it.next().value, 1); // istediğin yerde durabilirsin
assert.equal(it.next().value, 2);

assert.equal(firstCommon(shop, tree(7, 4, 8, 10)), 8);
assert.equal(firstCommon(shop, tree(4, 6)), null);
assert.equal(firstCommon(shop, undefined), null);
console.log("tamam");
