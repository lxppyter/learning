// İzin flag'leri: her özelliğe bir bit.
static final int READ = 1 << 0;
static final int WRITE = 1 << 1;
static final int EXEC = 1 << 2;

boolean has(int perm, int mask) {
  return (perm & mask) == mask;
}

// Çiftler birbirini yok eder, tek geçen kalır. O(n) süre, O(1) alan
int singleNumber(int... a) {
  int acc = 0;
  for (int x : a) acc ^= x;
  return acc;
}

// 0..n arasından eksik olan: index'leri ve değerleri birlikte XOR'la.
int missingNumber(int... a) {
  int acc = 0;
  for (int i = 0; i < a.length; i++) acc ^= a[i] ^ (i + 1);
  return acc;
}

// Tek kez geçen iki sayı.
int[] twoSingles(int... a) {
  int both = singleNumber(a); // x ^ y
  int bit = both & -both; // x ile y'nin farklı olduğu bir bit
  int x = 0;
  for (int v : a) if ((v & bit) != 0) x ^= v;
  return new int[] {x, both ^ x};
}

// 1 olan bitlerin sayısı: her adımda en sağdaki 1'i sil. (Integer.bitCount)
int countOnes(int x) {
  int n = 0;
  for (; x != 0; x &= x - 1) n++; // negatifte de çalışır: yalnızca bitlere bakar
  return n;
}

boolean isPowerOfTwo(int x) {
  return x > 0 && (x & (x - 1)) == 0;
}

// Subset'ler: 0'dan 2ⁿ - 1'e her sayı bir küme. O(n · 2ⁿ)
<T> List<List<T>> subsets(List<T> items) {
  var out = new ArrayList<List<T>>();
  for (int mask = 0; mask < 1 << items.size(); mask++) {
    var set = new ArrayList<T>();
    for (int i = 0; i < items.size(); i++) if ((mask >> i & 1) == 1) set.add(items.get(i));
    out.add(set);
  }
  return out;
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  int perm = READ | WRITE;
  check(perm == 0b011);
  check(has(perm, READ) && !has(perm, EXEC));
  check(!has(perm, READ | EXEC)); // ikisi birden yok
  perm &= ~WRITE;
  check(perm == READ);
  check((perm ^ EXEC) == (READ | EXEC));

  check(singleNumber(4, 1, 2, 1, 2) == 4);
  check(missingNumber(3, 0, 1) == 2);
  int[] two = twoSingles(1, 2, 1, 3, 2, 5);
  Arrays.sort(two);
  check(Arrays.equals(two, new int[] {3, 5}));

  check((40 & 39) == 32);
  check((40 & -40) == 8);
  check(countOnes(0b1011) == 3);
  check(countOnes(-1) == 32); // bütün bitler 1
  for (int x : new int[] {1, 2, 64}) check(isPowerOfTwo(x));
  for (int x : new int[] {3, 0, -8}) check(!isPowerOfTwo(x));

  check(subsets(List.of("A", "B")).toString().equals("[[], [A], [B], [A, B]]"));
  check(subsets(List.of("A", "B", "C")).get(5).equals(List.of("A", "C"))); // 101
  check((int) (1L << 32) == 0); // 32 bite kırpılır
  IO.println("tamam");
}
