// Kalası verilen noktalardan kesmenin en düşük ücreti; her kesim parçanın boyu kadar. O(n³)
int cutCost(int length, int... cuts) {
  int n = cuts.length + 2;
  int[] points = Arrays.copyOf(cuts, n); // sona eklenen 0, başlangıç noktasıdır
  points[n - 1] = length;
  Arrays.sort(points);
  var f = new int[n][n]; // f[i][j]: i ile j noktası arası
  for (int gap = 2; gap < n; gap++) { // kısa parçadan uzuna
    for (int i = 0; i + gap < n; i++) {
      int j = i + gap, best = Integer.MAX_VALUE;
      for (int k = i + 1; k < j; k++) best = Math.min(best, f[i][k] + f[k][j]); // ilk kesim k'da
      f[i][j] = points[j] - points[i] + best;
    }
  }
  return f[0][n - 1];
}

// Harf silerek elde edilen en uzun palindrome'un boyu. O(n²)
int longestPalindrome(String s) {
  int n = s.length();
  if (n == 0) return 0;
  var f = new int[n][n]; // f[i][j]: s[i..j]
  for (int i = n - 1; i >= 0; i--) { // f[i+1] hazır olsun diye sondan başa
    f[i][i] = 1;
    for (int j = i + 1; j < n; j++) {
      f[i][j] = s.charAt(i) == s.charAt(j) ? f[i + 1][j - 1] + 2 : Math.max(f[i + 1][j], f[i][j - 1]);
    }
  }
  return f[0][n - 1];
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  check(cutCost(10, 2, 4, 7) == 20);
  check(cutCost(10, 7, 2, 4) == 20); // sıra önemli değil
  check(cutCost(10, 3) == 10);
  check(cutCost(10) == 0);

  check(longestPalindrome("KAYMAK") == 5); // KAYAK
  check(longestPalindrome("ABC") == 1);
  check(longestPalindrome("AA") == 2);
  check(longestPalindrome("") == 0);
  IO.println("tamam");
}
