import assert from "node:assert/strict";

// Ring buffer queue: elemanlar yerinde kalır, baş ilerler.
class Queue<T> {
  private buf: (T | undefined)[];
  private head = 0;
  private count = 0;

  constructor(capacity = 4) {
    this.buf = new Array(capacity);
  }

  get size(): number {
    return this.count;
  }

  // O(1) ortalama
  enqueue(x: T): void {
    if (this.count === this.buf.length) this.grow();
    this.buf[(this.head + this.count) % this.buf.length] = x;
    this.count++;
  }

  // O(1)
  dequeue(): T | undefined {
    if (this.count === 0) return undefined;
    const x = this.buf[this.head];
    this.buf[this.head] = undefined;
    this.head = (this.head + 1) % this.buf.length;
    this.count--;
    return x;
  }

  peek(): T | undefined {
    return this.count === 0 ? undefined : this.buf[this.head];
  }

  // Elemanları head'den başlayarak sırayla yeni array'in başına kopyalar.
  private grow(): void {
    const bigger = new Array<T | undefined>(this.buf.length * 2);
    for (let i = 0; i < this.count; i++) bigger[i] = this.buf[(this.head + i) % this.buf.length];
    this.buf = bigger;
    this.head = 0;
  }
}

// --- deneme ---
const q = new Queue<string>(4);
q.enqueue("A");
q.enqueue("B");
q.enqueue("C");
assert.equal(q.dequeue(), "A");
q.enqueue("D");
q.enqueue("E"); // halka başa döner
assert.equal(q.dequeue(), "B");
q.enqueue("F");
q.enqueue("G"); // dolu: büyür, sıra korunmalı
assert.equal(q.size, 5);
const order: string[] = [];
while (q.size > 0) order.push(q.dequeue()!);
assert.deepEqual(order, ["C", "D", "E", "F", "G"]);
assert.equal(q.dequeue(), undefined);

const big = new Queue<number>(1);
for (let i = 0; i < 1000; i++) big.enqueue(i);
for (let i = 0; i < 1000; i++) assert.equal(big.dequeue(), i);
console.log("tamam");
