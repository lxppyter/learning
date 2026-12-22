import assert from "node:assert/strict";

type Item = { name: string; weight: number; value: number };

// En değerli seçimin eşyaları. O(n · kapasite) süre ve alan
function pack(items: Item[], capacity: number): string[] {
  // f[i][w]: ilk i eşyayla, w kapasitede en yüksek değer
  const f = [new Array<number>(capacity + 1).fill(0)];
  for (const { weight, value } of items) {
    const prev = f[f.length - 1];
    f.push(prev.map((skip, w) => (weight <= w ? Math.max(skip, value + prev[w - weight]) : skip)));
  }

  // Geriye: değer üst satırdan farklıysa eşya alınmıştır.
  const chosen: string[] = [];
  for (let i = items.length, w = capacity; i > 0; i--) {
    if (f[i][w] !== f[i - 1][w]) {
      chosen.push(items[i - 1].name);
      w -= items[i - 1].weight;
    }
  }
  return chosen.reverse();
}

// Yalnızca en yüksek değer: tek satır, O(kapasite) alan
function bestValue(items: Item[], capacity: number): number {
  const f = new Array<number>(capacity + 1).fill(0);
  for (const { weight, value } of items) {
    // Büyükten küçüğe: f[w - weight] hâlâ bu eşyasız hâli.
    for (let w = capacity; w >= weight; w--) f[w] = Math.max(f[w], value + f[w - weight]);
  }
  return f[capacity];
}

// Sayılar toplamları eşit iki gruba ayrılabilir mi?
function canSplit(nums: number[]): boolean {
  const total = nums.reduce((a, b) => a + b, 0);
  if (total % 2 !== 0) return false;
  const half = total / 2;
  const reach = new Array<boolean>(half + 1).fill(false); // hangi toplamlar kurulabilir?
  reach[0] = true;
  for (const x of nums) {
    for (let s = half; s >= x; s--) reach[s] ||= reach[s - x];
  }
  return reach[half];
}

// --- deneme ---
const bag: Item[] = [
  { name: "çadır", weight: 4, value: 7 },
  { name: "tulum", weight: 3, value: 5 },
  { name: "ocak", weight: 3, value: 5 },
  { name: "lamba", weight: 1, value: 1 },
];
assert.deepEqual(pack(bag, 6), ["tulum", "ocak"]);
assert.deepEqual(pack(bag, 0), []);
assert.equal(bestValue(bag, 6), 10); // kilosu en değerli olandan başlasaydık 8
assert.equal(bestValue(bag, 7), 12);
assert.equal(bestValue([bag[1]], 6), 5); // aynı tulum iki kez alınmaz

assert.equal(canSplit([1, 5, 11, 5]), true); // 11 ve 1 + 5 + 5
assert.equal(canSplit([1, 2, 5]), false);
console.log("tamam");
