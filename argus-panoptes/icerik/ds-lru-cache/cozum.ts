import assert from "node:assert/strict";

class LruNode<V> {
  key: number;
  value: V;
  prev: LruNode<V> = this;
  next: LruNode<V> = this;
  constructor(key: number, value: V) {
    this.key = key;
    this.value = value;
  }
}

// Hash map (anahtar → node) + sentinel'li doubly linked list (en yeni başta).
class LRUCache<V> {
  private map = new Map<number, LruNode<V>>();
  private head = new LruNode<V>(-1, undefined as V);
  private tail = new LruNode<V>(-1, undefined as V);
  private capacity: number;

  constructor(capacity: number) {
    this.capacity = capacity;
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  private unlink(n: LruNode<V>): void {
    n.prev.next = n.next;
    n.next.prev = n.prev;
  }

  private pushFront(n: LruNode<V>): void {
    n.prev = this.head;
    n.next = this.head.next;
    this.head.next.prev = n;
    this.head.next = n;
  }

  // O(1): bul ve en öne taşı. Okumak da kullanmaktır.
  get(key: number): V | undefined {
    const n = this.map.get(key);
    if (!n) return undefined;
    this.unlink(n);
    this.pushFront(n);
    return n.value;
  }

  // O(1): ekle ya da güncelle; yer yoksa sondakini at.
  put(key: number, value: V): void {
    if (this.capacity === 0) return;
    const existing = this.map.get(key);
    if (existing) {
      existing.value = value;
      this.unlink(existing);
      this.pushFront(existing);
      return;
    }
    const n = new LruNode(key, value);
    this.map.set(key, n);
    this.pushFront(n);
    if (this.map.size > this.capacity) {
      const oldest = this.tail.prev;
      this.unlink(oldest);
      this.map.delete(oldest.key); // node anahtarını bu yüzden taşıyor
    }
  }

  keys(): number[] {
    const out: number[] = [];
    for (let n = this.head.next; n !== this.tail; n = n.next) out.push(n.key);
    return out;
  }
}

// --- deneme: dersteki tablo ---
const c = new LRUCache<string>(2);
c.put(1, "A");
c.put(2, "B");
assert.equal(c.get(1), "A");
c.put(3, "C"); // 2 atılır
assert.equal(c.get(2), undefined);
c.put(4, "D"); // 1 atılır
assert.equal(c.get(1), undefined);
assert.equal(c.get(3), "C");
assert.deepEqual(c.keys(), [3, 4]);

c.put(4, "D2"); // güncelleme: boyut artmaz
assert.deepEqual(c.keys(), [4, 3]);
assert.equal(c.get(4), "D2");

const zero = new LRUCache<number>(0);
zero.put(1, 1);
assert.equal(zero.get(1), undefined);
console.log("tamam");
