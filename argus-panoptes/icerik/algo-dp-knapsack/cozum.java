record Item(String name, int weight, int value) {}

// En değerli seçimin eşyaları. O(n · kapasite) süre ve alan
List<String> pack(List<Item> items, int capacity) {
  int n = items.size();
  var f = new int[n + 1][capacity + 1]; // f[i][w]: ilk i eşyayla, w kapasitede en yüksek değer
  for (int i = 1; i <= n; i++) {
    Item item = items.get(i - 1);
    for (int w = 0; w <= capacity; w++) {
      f[i][w] = f[i - 1][w]; // bırak
      if (item.weight() <= w) {
        f[i][w] = Math.max(f[i][w], item.value() + f[i - 1][w - item.weight()]); // al
      }
    }
  }

  // Geriye: değer üst satırdan farklıysa eşya alınmıştır.
  var chosen = new ArrayList<String>();
  for (int i = n, w = capacity; i > 0; i--) {
    if (f[i][w] != f[i - 1][w]) {
      chosen.add(items.get(i - 1).name());
      w -= items.get(i - 1).weight();
    }
  }
  return chosen.reversed();
}

// Yalnızca en yüksek değer: tek satır, O(kapasite) alan
int bestValue(List<Item> items, int capacity) {
  var f = new int[capacity + 1];
  for (Item item : items) {
    // Büyükten küçüğe: f[w - ağırlık] hâlâ bu eşyasız hâli.
    for (int w = capacity; w >= item.weight(); w--) {
      f[w] = Math.max(f[w], item.value() + f[w - item.weight()]);
    }
  }
  return f[capacity];
}

// Sayılar toplamları eşit iki gruba ayrılabilir mi?
boolean canSplit(int... nums) {
  int total = Arrays.stream(nums).sum();
  if (total % 2 != 0) return false;
  int half = total / 2;
  var reach = new boolean[half + 1]; // hangi toplamlar kurulabilir?
  reach[0] = true;
  for (int x : nums) {
    for (int s = half; s >= x; s--) reach[s] |= reach[s - x];
  }
  return reach[half];
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  var bag = List.of(
      new Item("çadır", 4, 7), new Item("tulum", 3, 5), new Item("ocak", 3, 5), new Item("lamba", 1, 1));
  check(pack(bag, 6).equals(List.of("tulum", "ocak")));
  check(pack(bag, 0).isEmpty());
  check(bestValue(bag, 6) == 10); // kilosu en değerli olandan başlasaydık 8
  check(bestValue(bag, 7) == 12);
  check(bestValue(bag.subList(1, 2), 6) == 5); // aynı tulum iki kez alınmaz

  check(canSplit(1, 5, 11, 5)); // 11 ve 1 + 5 + 5
  check(!canSplit(1, 2, 5));
  IO.println("tamam");
}
