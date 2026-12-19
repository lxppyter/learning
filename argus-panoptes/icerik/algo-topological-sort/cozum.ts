import assert from "node:assert/strict";

// deps[a] = a'nın beklediği işler.
type Deps = Record<string, string[]>;

// Paralel yapılabilecek dalgalar; döngü varsa null. O(V + E)
function waves(deps: Deps): string[][] | null {
  const waiting = new Map<string, number>(); // in-degree
  const blocks = new Map<string, string[]>(); // b bitince sayısı düşecek işler
  for (const [job, needs] of Object.entries(deps)) {
    waiting.set(job, needs.length);
    for (const b of needs) blocks.set(b, [...(blocks.get(b) ?? []), job]);
  }
  const out: string[][] = [];
  let ready = [...waiting.keys()].filter((j) => waiting.get(j) === 0);
  let done = 0;
  while (ready.length > 0) {
    out.push(ready);
    done += ready.length;
    const next: string[] = [];
    for (const job of ready) {
      for (const other of blocks.get(job) ?? []) {
        const left = waiting.get(other)! - 1;
        waiting.set(other, left);
        if (left === 0) next.push(other);
      }
    }
    ready = next;
  }
  return done === waiting.size ? out : null; // eksik kaldıysa döngü var
}

const topoSort = (deps: Deps): string[] | null => waves(deps)?.flat() ?? null;

// Aynı iş DFS ile: bekledikleri bitince listeye yaz.
function topoSortDfs(deps: Deps): string[] | null {
  const state = new Map<string, "çalışılıyor" | "bitti">();
  const out: string[] = [];
  const visit = (job: string): boolean => {
    if (state.get(job) === "bitti") return true;
    if (state.get(job) === "çalışılıyor") return false; // döngü
    state.set(job, "çalışılıyor");
    if (!deps[job].every(visit)) return false;
    state.set(job, "bitti");
    out.push(job);
    return true;
  };
  return Object.keys(deps).every(visit) ? out : null;
}

// --- deneme ---
const deps: Deps = { uygulama: ["arayuz", "api"], arayuz: ["tasarim"], api: ["veri"], tasarim: [], veri: [] };
// Belirli bir sırayı değil, kuralı kontrol et.
const valid = (order: string[] | null): boolean =>
  order !== null &&
  order.length === Object.keys(deps).length &&
  Object.entries(deps).every(([job, needs]) => needs.every((n) => order.indexOf(n) < order.indexOf(job)));

assert.ok(valid(topoSort(deps)));
assert.ok(valid(topoSortDfs(deps)));
assert.deepEqual(waves(deps), [["tasarim", "veri"], ["arayuz", "api"], ["uygulama"]]);

const broken: Deps = { ...deps, veri: ["uygulama"] }; // senaryodaki düğüm
assert.equal(topoSort(broken), null);
assert.equal(topoSortDfs(broken), null);
assert.deepEqual(topoSort({}), []);
console.log("tamam");
