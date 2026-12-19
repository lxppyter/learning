import assert from "node:assert/strict";

// f[i][j]: a'nın ilk i, b'nin ilk j elemanının en uzun ortak kısmı. O(n · m)
function lcsTable(a: string[], b: string[]): number[][] {
  const f = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      f[i][j] = a[i - 1] === b[j - 1] ? f[i - 1][j - 1] + 1 : Math.max(f[i - 1][j], f[i][j - 1]);
    }
  }
  return f;
}

// "  x" değişmedi, "- x" silindi, "+ x" eklendi
function diff(a: string[], b: string[]): string[] {
  const f = lcsTable(a, b);
  const out: string[] = [];
  let [i, j] = [a.length, b.length];
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && a[i - 1] === b[j - 1]) {
      out.push("  " + a[i - 1]);
      i--;
      j--;
    } else if (j > 0 && (i === 0 || f[i][j - 1] >= f[i - 1][j])) {
      out.push("+ " + b[--j]);
    } else {
      out.push("- " + a[--i]);
    }
  }
  return out.reverse();
}

// a'yı b'ye çevirmek için en az silme, ekleme ve değiştirme. O(n · m) süre, O(m) alan
function editDistance(a: string, b: string): number {
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j); // boştan b'ye: j ekleme
  for (let i = 1; i <= a.length; i++) {
    const row = [i]; // boşa inmek: i silme
    for (let j = 1; j <= b.length; j++) {
      const replace = prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1);
      row.push(Math.min(replace, prev[j] + 1, row[j - 1] + 1));
    }
    prev = row;
  }
  return prev[b.length];
}

// --- deneme ---
const lcs = (a: string, b: string) => lcsTable([...a], [...b])[a.length][b.length];
assert.equal(lcs("KALEM", "KEMAL"), 3);
assert.equal(lcs("ABCB", "BDCB"), 3);
assert.equal(lcs("", "ABC"), 0);

assert.deepEqual(diff([..."KALEM"], [..."KEMAL"]), ["  K", "- A", "- L", "  E", "  M", "+ A", "+ L"]);
assert.deepEqual(diff(["bir", "iki"], ["sıfır", "bir", "iki"]), ["+ sıfır", "  bir", "  iki"]);
assert.deepEqual(diff(["bir"], []), ["- bir"]);

assert.equal(editDistance("kitten", "sitting"), 3);
assert.equal(editDistance("", "abc"), 3);
console.log("tamam");
