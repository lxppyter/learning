import assert from "node:assert/strict";

// Kapasitesi dolunca iki katına büyüyen array.
// JavaScript'in kendi Array'i bunu zaten yapar; burada içini görmek için yazıyoruz.
class DynamicArray<T> {
  private data: (T | undefined)[];
  private size = 0;

  constructor(capacity = 2) {
    this.data = new Array(capacity);
  }

  get length(): number {
    return this.size;
  }

  get capacity(): number {
    return this.data.length;
  }

  get(i: number): T {
    if (i < 0 || i >= this.size) throw new RangeError(`index ${i} sınır dışında`);
    return this.data[i] as T;
  }

  set(i: number, value: T): void {
    if (i < 0 || i >= this.size) throw new RangeError(`index ${i} sınır dışında`);
    this.data[i] = value;
  }

  // Ortalama O(1): çoğu zaman boş yuvaya yazar, ara sıra taşınır.
  push(value: T): void {
    if (this.size === this.data.length) this.grow();
    this.data[this.size++] = value;
  }

  // O(1): sondan siler, hiçbir şey kaydırmaz.
  pop(): T | undefined {
    if (this.size === 0) return undefined;
    const value = this.data[--this.size];
    this.data[this.size] = undefined;
    return value;
  }

  // O(n): i'den sonraki her eleman bir sağa kayar.
  insert(i: number, value: T): void {
    if (i < 0 || i > this.size) throw new RangeError(`index ${i} sınır dışında`);
    if (this.size === this.data.length) this.grow();
    for (let j = this.size; j > i; j--) this.data[j] = this.data[j - 1];
    this.data[i] = value;
    this.size++;
  }

  // O(n): i'den sonraki her eleman bir sola kayar.
  removeAt(i: number): T {
    const value = this.get(i);
    for (let j = i; j < this.size - 1; j++) this.data[j] = this.data[j + 1];
    this.data[--this.size] = undefined;
    return value;
  }

  private grow(): void {
    const bigger = new Array<T | undefined>(Math.max(1, this.data.length * 2));
    for (let i = 0; i < this.size; i++) bigger[i] = this.data[i];
    this.data = bigger;
  }

  toArray(): T[] {
    return this.data.slice(0, this.size) as T[];
  }
}

// --- deneme ---
const a = new DynamicArray<string>(2);
a.push("A");
a.push("B");
assert.equal(a.capacity, 2);
a.push("C"); // dolu: 4'e büyür
assert.equal(a.capacity, 4);
assert.deepEqual(a.toArray(), ["A", "B", "C"]);

a.insert(0, "Z");
assert.deepEqual(a.toArray(), ["Z", "A", "B", "C"]);
assert.equal(a.removeAt(1), "A");
assert.equal(a.pop(), "C");
assert.deepEqual(a.toArray(), ["Z", "B"]);
assert.throws(() => a.get(5), RangeError);

const big = new DynamicArray<number>(1);
for (let i = 0; i < 17; i++) big.push(i);
assert.equal(big.capacity, 32);
assert.equal(big.get(16), 16);
console.log("tamam");
