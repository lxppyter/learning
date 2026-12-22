// En az sayıda jetonun kendisi; ödenemiyorsa boş Optional. O(tutar · jeton türü)
Optional<List<Integer>> fewestCoins(int[] coins, int amount) {
  final int INF = amount + 1; // ulaşılamaz: hiçbir cevap bu kadar büyük olamaz
  var f = new int[amount + 1];
  var last = new int[amount + 1]; // son verilen jeton
  Arrays.fill(f, INF);
  f[0] = 0;
  for (int x = 1; x <= amount; x++) {
    for (int c : coins) {
      if (c <= x && f[x - c] + 1 < f[x]) {
        f[x] = f[x - c] + 1;
        last[x] = c;
      }
    }
  }
  if (f[amount] == INF) return Optional.empty();

  var used = new ArrayList<Integer>();
  for (int x = amount; x > 0; x -= last[x]) used.add(last[x]);
  return Optional.of(used);
}

// Sıra önemsiz: 1+1+4 ile 4+1+1 aynı. Jetonlar dış döngüde.
long countCombinations(int[] coins, int amount) {
  var ways = new long[amount + 1];
  ways[0] = 1; // hiç jeton vermemek
  for (int c : coins) {
    for (int x = c; x <= amount; x++) ways[x] += ways[x - c];
  }
  return ways[amount];
}

// Sıra önemli: 1+1+4 ile 4+1+1 farklı. Tutarlar dış döngüde.
long countSequences(int[] coins, int amount) {
  var ways = new long[amount + 1];
  ways[0] = 1;
  for (int x = 1; x <= amount; x++) {
    for (int c : coins) if (c <= x) ways[x] += ways[x - c];
  }
  return ways[amount];
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  int[] coins = {1, 3, 4};
  check(fewestCoins(coins, 6).orElseThrow().equals(List.of(3, 3))); // en büyükten başlasaydık 3 jeton
  check(fewestCoins(coins, 0).orElseThrow().isEmpty());
  check(fewestCoins(new int[] {5, 10}, 12).isEmpty());

  check(countCombinations(coins, 6) == 4);
  check(countCombinations(new int[] {1, 2, 5}, 5) == 4);
  check(countCombinations(new int[] {5, 10}, 12) == 0);
  check(countSequences(coins, 6) == 9);
  IO.println("tamam");
}
