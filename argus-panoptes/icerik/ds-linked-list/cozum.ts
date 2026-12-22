import assert from "node:assert/strict";

class ListNode<T> {
  value: T;
  next: ListNode<T> | null = null;
  constructor(value: T) {
    this.value = value;
  }
}

// Tek yönlü linked list. tail'i tuttuğumuz için sona ekleme de O(1).
class LinkedList<T> {
  head: ListNode<T> | null = null;
  tail: ListNode<T> | null = null;
  size = 0;

  // O(1)
  pushFront(value: T): void {
    const node = new ListNode(value);
    node.next = this.head;
    this.head = node;
    if (this.tail === null) this.tail = node;
    this.size++;
  }

  // O(1)
  pushBack(value: T): void {
    const node = new ListNode(value);
    if (this.tail === null) {
      this.head = this.tail = node;
    } else {
      this.tail.next = node;
      this.tail = node;
    }
    this.size++;
  }

  // O(1)
  popFront(): T | undefined {
    if (this.head === null) return undefined;
    const value = this.head.value;
    this.head = this.head.next;
    if (this.head === null) this.tail = null;
    this.size--;
    return value;
  }

  // O(n): değeri bulmak için baştan yürür.
  remove(value: T): boolean {
    // Sahte başlangıç node'u: baştaki node'u ayrı ele almamak için.
    const dummy = new ListNode<T>(value);
    dummy.next = this.head;
    let prev = dummy;
    while (prev.next !== null && prev.next.value !== value) prev = prev.next;
    if (prev.next === null) return false;
    if (prev.next === this.tail) this.tail = prev === dummy ? null : prev;
    prev.next = prev.next.next;
    this.head = dummy.next;
    this.size--;
    return true;
  }

  // O(n) zaman, O(1) alan: her okun yönünü çevirir.
  reverse(): void {
    let prev: ListNode<T> | null = null;
    let cur = this.head;
    this.tail = cur;
    while (cur !== null) {
      const next = cur.next; // önce sakla, sonra çevir
      cur.next = prev;
      prev = cur;
      cur = next;
    }
    this.head = prev;
  }

  toArray(): T[] {
    const out: T[] = [];
    for (let n = this.head; n !== null; n = n.next) out.push(n.value);
    return out;
  }
}

// --- deneme ---
const list = new LinkedList<number>();
list.pushBack(2);
list.pushBack(3);
list.pushFront(1);
assert.deepEqual(list.toArray(), [1, 2, 3]);

list.reverse();
assert.deepEqual(list.toArray(), [3, 2, 1]);
assert.equal(list.tail?.value, 1);

assert.equal(list.remove(1), true); // son node'u sil: tail güncellenmeli
assert.equal(list.tail?.value, 2);
list.pushBack(9);
assert.deepEqual(list.toArray(), [3, 2, 9]);
assert.equal(list.remove(42), false);

assert.equal(list.popFront(), 3);
assert.equal(list.popFront(), 2);
assert.equal(list.popFront(), 9);
assert.equal(list.popFront(), undefined);
assert.equal(list.tail, null);
assert.equal(list.size, 0);
console.log("tamam");
