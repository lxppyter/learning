import assert from "node:assert/strict";

// Basit çözüm: bütün çiftler. O(n²), ama doğruluğundan emin olduğumuz ölçü
function twoSumSlow(nums: number[], target: number): [number, number] | null {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) return [i, j];
    }
  }
  return null;
}

// Boşa iş gitti: "eşini daha önce gördüm mü?" sorusu O(1). Toplam O(n)
function twoSum(nums: number[], target: number): [number, number] | null {
  const seen = new Map<number, number>(); // sayı → index
  for (let j = 0; j < nums.length; j++) {
    const i = seen.get(target - nums[j]);
    if (i !== undefined) return [i, j];
    seen.set(nums[j], j); // önce ara, sonra not et: eleman kendisiyle eşleşmez
  }
  return null;
}

// --- deneme ---
assert.deepEqual(twoSum([4, 9, 7, 2], 9), [2, 3]);
assert.deepEqual(twoSum([3, 3], 6), [0, 1]);
assert.equal(twoSum([3], 6), null);
assert.equal(twoSum([], 0), null);

// İki çözümü yarıştır: küçük, rastgele girdilerde ikisi de aynı şeyi söylemeli.
let seed = 7;
const random = (n: number) => (seed = (seed * 48271) % 2147483647) % n;
for (let round = 0; round < 2000; round++) {
  const nums = Array.from({ length: random(8) }, () => random(21) - 10);
  const target = random(21) - 10;
  const fast = twoSum(nums, target);
  assert.equal(fast === null, twoSumSlow(nums, target) === null);
  if (fast) assert.ok(fast[0] < fast[1] && nums[fast[0]] + nums[fast[1]] === target);
}
console.log("tamam");
