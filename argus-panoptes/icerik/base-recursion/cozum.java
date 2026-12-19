record Folder(long own, List<Folder> children) {}

// Klasörün boyutu = kendi dosyaları + alt klasörlerinin boyutu. O(klasör sayısı)
long size(Folder folder) {
  long total = folder.own();
  for (Folder child : folder.children()) total += size(child); // alt klasör yoksa döngü dönmez: base case
  return total;
}

// Aynı iş, recursion olmadan: bekleyen klasörleri kendi stack'imizde tutarız.
long sizeWithStack(Folder root) {
  long total = 0;
  var waiting = new ArrayDeque<Folder>(List.of(root));
  while (!waiting.isEmpty()) {
    Folder folder = waiting.pop();
    total += folder.own();
    folder.children().forEach(waiting::push);
  }
  return total;
}

// base üzeri exp (exp ≥ 0). Üs her çağrıda yarıya iner: O(log exp)
long power(long base, int exp) {
  if (exp == 0) return 1; // base case
  long half = power(base, exp / 2); // bir kez hesapla, iki kez kullan
  return exp % 2 == 0 ? half * half : half * half * base;
}

// --- deneme ---
Folder leaf(long own) {
  return new Folder(own, List.of());
}

void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  var photos = new Folder(3, List.of(new Folder(5, List.of(leaf(8))), leaf(2)));
  check(size(photos) == 18);
  check(sizeWithStack(photos) == 18);
  check(size(leaf(0)) == 0);

  // 100.000 kat iç içe klasör: stack'li sürüm derinliğe takılmaz.
  Folder deep = leaf(1);
  for (int i = 1; i < 100_000; i++) deep = new Folder(1, List.of(deep));
  check(sizeWithStack(deep) == 100_000);

  check(power(2, 10) == 1024);
  check(power(2, 13) == 8192);
  check(power(7, 0) == 1);
  IO.println("tamam");
}
