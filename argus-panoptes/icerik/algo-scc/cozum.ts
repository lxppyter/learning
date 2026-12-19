import assert from "node:assert/strict";

// graph[a]: a'dan çıkan oklar

// Her node'un grup numarası. Oklar küçük numaralı gruptan büyüğe gider. O(V + E)
function components(graph: number[][]): number[] {
  const n = graph.length;
  const finished: number[] = [];
  const seen = new Array<boolean>(n).fill(false);
  const visit = (node: number) => {
    seen[node] = true;
    for (const next of graph[node]) if (!seen[next]) visit(next);
    finished.push(node); // işi bitti
  };
  for (let node = 0; node < n; node++) if (!seen[node]) visit(node);

  const reversed: number[][] = graph.map(() => []);
  graph.forEach((nexts, node) => nexts.forEach((next) => reversed[next].push(node)));

  const group = new Array<number>(n).fill(-1);
  const collect = (node: number, id: number) => {
    group[node] = id;
    for (const next of reversed[node]) if (group[next] === -1) collect(next, id);
  };
  let count = 0;
  for (const node of finished.reverse()) if (group[node] === -1) collect(node, count++);
  return group;
}

// Herkese ulaşmak için başlanması gereken en az sayıda node. O(V + E)
function starters(graph: number[][]): number[] {
  const group = components(graph);
  const covered = new Set<number>(); // başka gruptan ok alanlar
  graph.forEach((nexts, node) => {
    for (const next of nexts) if (group[next] !== group[node]) covered.add(group[next]);
  });
  const out: number[] = [];
  group.forEach((id, node) => {
    if (covered.has(id)) return;
    covered.add(id); // gruptan tek kişi yeter
    out.push(node);
  });
  return out;
}

// --- deneme ---
const branches = [[1], [2], [0, 3], [4], [3], [4, 6], [5]];
assert.deepEqual(components(branches), [1, 1, 1, 2, 2, 0, 0]);
assert.deepEqual(starters(branches), [0, 5]);

assert.deepEqual(components([[1], [2], []]), [0, 1, 2]); // cycle yok
assert.deepEqual(starters([[1], [2], []]), [0]);
assert.deepEqual(components([[1], [2], [0]]), [0, 0, 0]); // tek halka
assert.deepEqual(starters([[], [], []]), [0, 1, 2]); // kimse kimseye iletmiyor
assert.deepEqual(components([]), []);

// 4 → 5 eklenince iki grup birleşir
assert.deepEqual(starters([[1], [2], [0, 3], [4], [3, 5], [4, 6], [5]]), [0]);
console.log("tamam");
