// Yukarıdan aşağı: her cevabı bir kez hesapla, sakla. O(n) süre, O(n) alan
long climbMemo(int n, Map<Integer, Long> memo) {
  if (n <= 1) return 1;
  Long saved = memo.get(n);
  if (saved != null) return saved;
  long ways = climbMemo(n - 1, memo) + climbMemo(n - 2, memo);
  memo.put(n, ways);
  return ways;
}

// Aşağıdan yukarı: yalnızca son iki değer. O(n) süre, O(1) alan
long climb(int n) { // int olsaydı n = 46'da taşardı
  long prev = 1; // f(0)
  long cur = 1; // f(1)
  for (int i = 2; i <= n; i++) {
    long next = prev + cur;
    prev = cur;
    cur = next;
  }
  return cur;
}

// amount'u ödemek için en az para sayısı; ödenemiyorsa -1. O(amount · para türü)
int minCoins(int[] coins, int amount) {
  final int INF = amount + 1; // ulaşılamaz: hiçbir cevap amount'u geçemez
  var f = new int[amount + 1];
  Arrays.fill(f, INF);
  f[0] = 0;
  for (int x = 1; x <= amount; x++) {
    for (int c : coins) if (c <= x) f[x] = Math.min(f[x], f[x - c] + 1);
  }
  return f[amount] == INF ? -1 : f[amount];
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  long[] want = {1, 2, 3, 5, 8};
  for (int n = 1; n <= 5; n++) check(climb(n) == want[n - 1]);
  for (int n = 0; n <= 40; n++) check(climbMemo(n, new HashMap<>()) == climb(n));
  check(climb(50) == 20_365_011_074L);

  check(minCoins(new int[] {1, 5, 6}, 10) == 2); // greedy yöntem 5 derdi
  check(minCoins(new int[] {1, 5, 6}, 0) == 0);
  check(minCoins(new int[] {5}, 3) == -1);
  check(minCoins(new int[] {2, 5}, 11) == 4); // 5 + 2 + 2 + 2
  IO.println("tamam");
}
