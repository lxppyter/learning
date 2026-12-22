final Random random = new Random(1);

// Uzunluğu bilinmeyen akıştan eşit şansla k eleman. O(n), bellek O(k)
<T> List<T> sample(Iterable<T> stream, int k) {
  var chosen = new ArrayList<T>();
  int seen = 0;
  for (T item : stream) {
    seen++;
    if (chosen.size() < k) {
      chosen.add(item); // yer var
      continue;
    }
    int spot = random.nextInt(seen);
    if (spot < k) chosen.set(spot, item); // k / seen ihtimalle girer
  }
  return chosen;
}

// Fisher-Yates: listeyi yerinde karıştırır. O(n)
<T> void shuffle(List<T> list) {
  for (int i = list.size() - 1; i > 0; i--) {
    Collections.swap(list, i, random.nextInt(i + 1)); // henüz yerleşmeyenlerden biri
  }
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  check(sample(List.of(1, 2), 5).equals(List.of(1, 2))); // akış kısa: hepsi
  check(sample(List.of(), 3).isEmpty());

  // 5 elemandan 2'si: her biri denemelerin 2/5'inde seçilmeli
  var picked = new int[5];
  for (int t = 0; t < 50_000; t++) {
    for (int x : sample(List.of(0, 1, 2, 3, 4), 2)) picked[x]++;
  }
  for (int times : picked) check(Math.abs(times - 20_000) < 1_000);

  // 3 elemanın 6 sıralaması eşit sıklıkta çıkmalı
  var orders = new HashMap<List<String>, Integer>();
  for (int t = 0; t < 60_000; t++) {
    var letters = new ArrayList<>(List.of("a", "b", "c"));
    shuffle(letters);
    orders.merge(letters, 1, Integer::sum);
  }
  check(orders.size() == 6);
  for (int times : orders.values()) check(Math.abs(times - 10_000) < 900);
  IO.println("tamam");
}
