import assert from "node:assert/strict";

// Kare matrix'i yerinde, saat yönünde 90° döndürür. O(n²) süre, O(1) alan
function rotate(m: number[][]): void {
  for (let r = 0; r < m.length; r++) {
    for (let c = r + 1; c < m.length; c++) [m[r][c], m[c][r]] = [m[c][r], m[r][c]]; // transpose
  }
  for (const row of m) row.reverse();
}

// Dıştan içe dolanarak bütün hücreler. O(satır · sütun)
function spiral(m: number[][]): number[] {
  const out: number[] = [];
  let [top, bottom, left, right] = [0, m.length - 1, 0, m[0].length - 1];
  while (top <= bottom && left <= right) {
    for (let c = left; c <= right; c++) out.push(m[top][c]);
    top++;
    for (let r = top; r <= bottom; r++) out.push(m[r][right]);
    right--;
    if (top <= bottom) for (let c = right; c >= left; c--) out.push(m[bottom][c]); // satır kaldıysa
    bottom--;
    if (left <= right) for (let r = bottom; r >= top; r--) out.push(m[r][left]); // sütun kaldıysa
    left++;
  }
  return out;
}

// (r, c)'nin dört komşusundaki değerler; matrix'in dışına çıkanlar atlanır
function neighbours(m: number[][], r: number, c: number): number[] {
  const directions = [[-1, 0], [0, 1], [1, 0], [0, -1]]; // yukarı, sağ, aşağı, sol
  return directions
    .map(([dr, dc]) => m[r + dr]?.[c + dc])
    .filter((value) => value !== undefined);
}

// --- deneme ---
const photo = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];
assert.deepEqual(neighbours(photo, 1, 1), [2, 6, 8, 4]);
assert.deepEqual(neighbours(photo, 0, 0), [2, 4]); // köşede iki komşu var

rotate(photo);
assert.deepEqual(photo, [[7, 4, 1], [8, 5, 2], [9, 6, 3]]);
for (let i = 0; i < 3; i++) rotate(photo); // dört kez döndürünce başa döner
assert.deepEqual(photo, [[1, 2, 3], [4, 5, 6], [7, 8, 9]]);

assert.deepEqual(spiral([[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]), [1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]);
assert.deepEqual(spiral([[1, 2, 3]]), [1, 2, 3]); // tek satır iki kez okunmaz
assert.deepEqual(spiral([[1], [2], [3]]), [1, 2, 3]);
console.log("tamam");
