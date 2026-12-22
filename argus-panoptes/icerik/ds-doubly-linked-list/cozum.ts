import assert from "node:assert/strict";

class DNode<T> {
  value: T;
  prev: DNode<T> = this; // sentinel'ler için geçici; listeye girince değişir
  next: DNode<T> = this;
  constructor(value: T) {
    this.value = value;
  }
}

// İki sentinel node'lu doubly linked list: head ve tail hiçbir değer taşımaz.
class DoublyLinkedList<T> {
  private head = new DNode<T>(undefined as T);
  private tail = new DNode<T>(undefined as T);
  size = 0;

  constructor() {
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  // a ile a.next arasına ekler. Önce yeni node'un okları, sonra neighbor'lar.
  private insertAfter(a: DNode<T>, value: T): DNode<T> {
    const x = new DNode(value);
    const b = a.next;
    x.prev = a;
    x.next = b;
    a.next = x;
    b.prev = x;
    this.size++;
    return x;
  }

  pushFront(value: T): DNode<T> {
    return this.insertAfter(this.head, value);
  }

  pushBack(value: T): DNode<T> {
    return this.insertAfter(this.tail.prev, value);
  }

  // O(1): node öncekini bildiği için yürümeye gerek yok.
  remove(x: DNode<T>): T {
    x.prev.next = x.next;
    x.next.prev = x.prev;
    x.prev = x.next = x; // iki kez çıkarılmaya karşı bağları temizle
    this.size--;
    return x.value;
  }

  popFront(): T | undefined {
    return this.size === 0 ? undefined : this.remove(this.head.next);
  }

  popBack(): T | undefined {
    return this.size === 0 ? undefined : this.remove(this.tail.prev);
  }

  toArray(): T[] {
    const out: T[] = [];
    for (let n = this.head.next; n !== this.tail; n = n.next) out.push(n.value);
    return out;
  }

  toArrayReversed(): T[] {
    const out: T[] = [];
    for (let n = this.tail.prev; n !== this.head; n = n.prev) out.push(n.value);
    return out;
  }
}

// --- deneme ---
const list = new DoublyLinkedList<string>();
list.pushBack("B");
const c = list.pushBack("C");
list.pushFront("A");
assert.deepEqual(list.toArray(), ["A", "B", "C"]);
assert.deepEqual(list.toArrayReversed(), ["C", "B", "A"]); // geri yön de sağlam mı?

assert.equal(list.remove(c), "C"); // elimizdeki node'u O(1)'de çıkar
assert.deepEqual(list.toArray(), ["A", "B"]);
assert.deepEqual(list.toArrayReversed(), ["B", "A"]);

assert.equal(list.popBack(), "B");
assert.equal(list.popFront(), "A");
assert.equal(list.popFront(), undefined);
assert.equal(list.size, 0);
assert.deepEqual(list.toArray(), []);
console.log("tamam");
