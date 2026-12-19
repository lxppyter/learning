import assert from "node:assert/strict";

// 0 ile n - 1 arasında rastgele bir tam sayı
const below = (n: number) => Math.floor(Math.random() * n);

// Uzunluğu bilinmeyen akıştan eşit şansla k eleman. O(n), bellek O(k)
function sample<T>(stream: Iterable<T>, k: number): T[] {
  const chosen: T[] = [];
  let seen = 0;
  for (const item of stream) {
    seen++;
    if (chosen.length < k) {
      chosen.push(item); // yer var
      continue;
    }
    const spot = below(seen);
    if (spot < k) chosen[spot] = item; // k / seen ihtimalle girer
  }
  return chosen;
}

// Fisher-Yates: listeyi yerinde karıştırır. O(n)
function shuffle<T>(list: T[]): T[] {
  for (let i = list.length - 1; i > 0; i--) {
    const j = below(i + 1); // henüz yerleşmeyenlerden biri
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

// --- deneme ---
assert.deepEqual(sample([1, 2], 5), [1, 2]); // akış kısa: hepsi
assert.deepEqual(sample([], 3), []);

// 5 elemandan 2'si: her biri denemelerin 2/5'inde seçilmeli
const picked = [0, 0, 0, 0, 0];
for (let t = 0; t < 50_000; t++) for (const x of sample([0, 1, 2, 3, 4], 2)) picked[x]++;
for (const times of picked) assert.ok(Math.abs(times - 20_000) < 1_000);

// 3 elemanın 6 sıralaması eşit sıklıkta çıkmalı
const orders = new Map<string, number>();
for (let t = 0; t < 60_000; t++) {
  const key = shuffle(["a", "b", "c"]).join("");
  orders.set(key, (orders.get(key) ?? 0) + 1);
}
assert.equal(orders.size, 6);
for (const times of orders.values()) assert.ok(Math.abs(times - 10_000) < 900);
console.log("tamam");
