final int INF = Integer.MAX_VALUE / 2;

// cost[kişi][iş]. Herkese bir iş: en düşük toplam. O(2ⁿ · n)
int assign(int[][] cost) {
  int n = cost.length;
  var f = new int[1 << n]; // f[mask]: bu işler dağıtıldı
  Arrays.fill(f, INF);
  f[0] = 0;
  for (int mask = 0; mask < 1 << n; mask++) {
    int person = Integer.bitCount(mask);
    for (int job = 0; job < n; job++) {
      if ((mask >> job & 1) == 1) continue; // iş alınmış
      int next = mask | 1 << job;
      f[next] = Math.min(f[next], f[mask] + cost[person][job]);
    }
  }
  return f[(1 << n) - 1];
}

// 0'dan çıkıp her yere bir kez uğrayan ve dönen en kısa tur. O(2ⁿ · n²)
int shortestTour(int[][] dist) {
  int n = dist.length, full = (1 << n) - 1;
  var f = new int[1 << n][n]; // f[mask][last]: mask gezildi, şu an last'tayız
  for (int[] row : f) Arrays.fill(row, INF);
  f[1][0] = 0;
  for (int mask = 1; mask <= full; mask++) {
    for (int last = 0; last < n; last++) {
      if (f[mask][last] == INF) continue; // ulaşılamayan durum
      for (int next = 0; next < n; next++) {
        if ((mask >> next & 1) == 1) continue;
        int to = mask | 1 << next;
        f[to][next] = Math.min(f[to][next], f[mask][last] + dist[last][next]);
      }
    }
  }
  int best = INF;
  for (int last = 0; last < n; last++) best = Math.min(best, f[full][last] + dist[last][0]);
  return best;
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  check(assign(new int[][] {{4, 1, 3}, {2, 0, 5}, {3, 2, 2}}) == 5);
  check(assign(new int[][] {{7}}) == 7);

  int[][] map = {{0, 3, 8, 4}, {3, 0, 5, 7}, {8, 5, 0, 6}, {4, 7, 6, 0}};
  check(shortestTour(map) == 18); // 0 → 1 → 2 → 3 → 0
  check(shortestTour(new int[][] {{0, 1, 9}, {9, 0, 1}, {1, 9, 0}}) == 3); // tek yönlü ucuz yollar
  check(shortestTour(new int[][] {{0}}) == 0);

  // 15 kişi: herkesin en iyi işi farklı, cevap 0 olmalı.
  var many = new int[15][15];
  for (int i = 0; i < 15; i++) for (int j = 0; j < 15; j++) many[i][j] = Math.abs(i - j * 4 % 15);
  check(assign(many) == 0);
  IO.println("tamam");
}
