import assert from "node:assert/strict";

// Separate chaining ile hash table. Anahtarlar metin.
class HashTable<V> {
  private buckets: [string, V][][];
  size = 0;

  constructor(capacity = 4) {
    this.buckets = Array.from({ length: capacity }, () => []);
  }

  // FNV-1a: basit ve iyi dağıtan bir metin hash'i (32 bit).
  private hash(key: string): number {
    let h = 0x811c9dc5;
    for (const byte of new TextEncoder().encode(key)) {
      h ^= byte;
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h;
  }

  private bucketOf(key: string): [string, V][] {
    return this.buckets[this.hash(key) % this.buckets.length];
  }

  // Ortalama O(1)
  set(key: string, value: V): void {
    const bucket = this.bucketOf(key);
    const entry = bucket.find(([k]) => k === key);
    if (entry) {
      entry[1] = value; // anahtar varsa değeri güncelle
      return;
    }
    bucket.push([key, value]);
    this.size++;
    if (this.size / this.buckets.length > 0.75) this.rehash();
  }

  // Ortalama O(1)
  get(key: string): V | undefined {
    return this.bucketOf(key).find(([k]) => k === key)?.[1];
  }

  // Ortalama O(1)
  delete(key: string): boolean {
    const bucket = this.bucketOf(key);
    const i = bucket.findIndex(([k]) => k === key);
    if (i < 0) return false;
    bucket.splice(i, 1);
    this.size--;
    return true;
  }

  // İki katına büyü ve her anahtarı yeni yuva sayısına göre yeniden yerleştir.
  private rehash(): void {
    const old = this.buckets;
    this.buckets = Array.from({ length: old.length * 2 }, () => []);
    for (const bucket of old) for (const [k, v] of bucket) this.bucketOf(k).push([k, v]);
  }

  get capacity(): number {
    return this.buckets.length;
  }
}

// Hash table ile Two Sum: O(n).
function twoSum(nums: number[], target: number): [number, number] | null {
  const seen = new Map<number, number>(); // değer → index
  for (let i = 0; i < nums.length; i++) {
    const j = seen.get(target - nums[i]);
    if (j !== undefined) return [j, i];
    seen.set(nums[i], i);
  }
  return null;
}

// --- deneme ---
const t = new HashTable<number>();
t.set("elma", 3);
t.set("armut", 5);
t.set("kiraz", 8);
t.set("elma", 4); // güncelleme, yeni eleman değil
assert.equal(t.size, 3);
assert.equal(t.get("elma"), 4);
assert.equal(t.get("muz"), undefined);
assert.equal(t.capacity, 4); // 3/4 = 0,75: eşik aşılmadı
t.set("üzüm", 2);
assert.equal(t.capacity, 8); // 4/4 > 0,75: iki katına büyüdü
assert.equal(t.delete("armut"), true);
assert.equal(t.get("armut"), undefined);
for (let i = 0; i < 1000; i++) t.set(`k${i}`, i);
for (let i = 0; i < 1000; i++) assert.equal(t.get(`k${i}`), i);
assert.equal(t.size, 1003);

assert.deepEqual(twoSum([2, 7, 11, 15], 9), [0, 1]);
assert.deepEqual(twoSum([3, 2, 4], 6), [1, 2]);
assert.equal(twoSum([1, 2], 7), null);
console.log("tamam");
