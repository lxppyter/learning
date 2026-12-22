// Her gün için: daha sıcak bir güne kaç gün var? Yoksa 0. O(n)
int[] daysUntilWarmer(int... temps) {
  var wait = new int[temps.length];
  var stack = new ArrayDeque<Integer>(); // cevabını bekleyen günlerin index'leri
  for (int i = 0; i < temps.length; i++) {
    while (!stack.isEmpty() && temps[stack.peek()] < temps[i]) {
      int j = stack.pop();
      wait[j] = i - j;
    }
    stack.push(i);
  }
  return wait;
}

// Histograma sığan en büyük dikdörtgenin alanı. O(n)
int largestRectangle(int... heights) {
  var stack = new ArrayDeque<Integer>(); // boyları küçükten büyüğe giden sütunlar
  int best = 0;
  for (int i = 0; i <= heights.length; i++) {
    int current = i < heights.length ? heights[i] : 0; // sondaki 0, stack'i boşaltır
    while (!stack.isEmpty() && heights[stack.peek()] >= current) {
      int height = heights[stack.pop()];
      int left = stack.isEmpty() ? 0 : stack.peek() + 1;
      best = Math.max(best, height * (i - left));
    }
    stack.push(i);
  }
  return best;
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  check(Arrays.equals(daysUntilWarmer(21, 19, 20, 24, 22, 25), new int[] {3, 1, 1, 2, 1, 0}));
  check(Arrays.equals(daysUntilWarmer(20, 20), new int[] {0, 0})); // eşit, daha sıcak değildir
  check(largestRectangle(3, 1, 4, 5, 2) == 8);
  check(largestRectangle(2, 2, 2) == 6);
  check(largestRectangle() == 0);

  // Basit çözümle aynı sonuç: her başlangıçtan sağa uzat.
  int[] wave = IntStream.range(0, 300).map(i -> i * 7919 % 101).toArray();
  int slow = 0;
  for (int i = 0; i < wave.length; i++) {
    for (int j = i, low = wave[i]; j < wave.length; j++) {
      low = Math.min(low, wave[j]);
      slow = Math.max(slow, low * (j - i + 1));
    }
  }
  check(largestRectangle(wave) == slow);
  IO.println("tamam");
}
