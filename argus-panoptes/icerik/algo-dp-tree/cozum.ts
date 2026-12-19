import assert from "node:assert/strict";

// children[i]: i'nin child'ları; root 0.

// Kimse parent'ıyla birlikte seçilmeden en büyük toplam. O(n)
function bestParty(value: number[], children: number[][]): number {
  // Alt tree için [node seçilirse, seçilmezse] en iyi toplamlar
  const solve = (node: number): [take: number, skip: number] => {
    let take = value[node];
    let skip = 0;
    for (const child of children[node]) {
      const [childTake, childSkip] = solve(child);
      take += childSkip;
      skip += Math.max(childTake, childSkip);
    }
    return [take, skip];
  };
  return Math.max(...solve(0));
}

// En uzak iki node arasındaki edge sayısı. O(n)
function diameter(children: number[][]): number {
  let best = 0;
  const depth = (node: number): number => {
    let longest = 0; // şimdiye kadarki en derin kol
    for (const child of children[node]) {
      const arm = depth(child) + 1;
      best = Math.max(best, longest + arm); // iki kolu burada birleştir
      longest = Math.max(longest, arm);
    }
    return longest; // yukarıya yalnızca tek kol
  };
  depth(0);
  return best;
}

// --- deneme ---
const company = [[1, 2], [3, 4], [5], [], [], []];
assert.equal(bestParty([4, 4, 7, 2, 5, 1], company), 14); // 2, 3 ve 4
assert.equal(bestParty([9], [[]]), 9);
assert.equal(bestParty([2, 7, 9, 3, 1], [[1], [2], [3], [4], []]), 12); // zincir: 2 + 9 + 1

assert.equal(diameter(company), 4); // 3 → 1 → 0 → 2 → 5
assert.equal(diameter([[]]), 0);
// En uzun yol root'tan geçmiyor: 4 → 2 → 1 → 3 → 5
assert.equal(diameter([[1], [2, 3], [4], [5], [], []]), 4);
console.log("tamam");
