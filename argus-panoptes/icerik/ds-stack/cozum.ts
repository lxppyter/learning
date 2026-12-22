import assert from "node:assert/strict";

// Array'in sonunu üst kabul eden stack.
class Stack<T> {
  private items: T[] = [];

  push(x: T): void {
    this.items.push(x);
  }

  pop(): T | undefined {
    return this.items.pop();
  }

  peek(): T | undefined {
    return this.items[this.items.length - 1];
  }

  get size(): number {
    return this.items.length;
  }

  isEmpty(): boolean {
    return this.items.length === 0;
  }
}

const PAIRS: Record<string, string> = { ")": "(", "]": "[", "}": "{" };

// Her kapanan parantez en son açılanla eşleşmeli. O(n) zaman, O(n) alan.
function isBalanced(text: string): boolean {
  const stack = new Stack<string>();
  for (const ch of text) {
    if (ch === "(" || ch === "[" || ch === "{") {
      stack.push(ch);
    } else if (ch in PAIRS) {
      if (stack.isEmpty() || stack.pop() !== PAIRS[ch]) return false;
    }
  }
  return stack.isEmpty(); // açık kalan parantez olmamalı
}

// --- deneme ---
const s = new Stack<number>();
s.push(1);
s.push(2);
assert.equal(s.pop(), 2);
s.push(3);
s.push(4);
assert.equal(s.pop(), 4);
assert.equal(s.pop(), 3);
assert.equal(s.peek(), 1);
assert.equal(s.size, 1);

assert.equal(isBalanced("{[()]}"), true);
assert.equal(isBalanced("if (a[i] > 0) { f(x); }"), true);
assert.equal(isBalanced("([)]"), false);
assert.equal(isBalanced("(("), false);
assert.equal(isBalanced(")("), false);
assert.equal(isBalanced(""), true);
console.log("tamam");
