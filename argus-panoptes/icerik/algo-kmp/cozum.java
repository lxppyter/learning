// lps[i]: p[0..i] parçasının hem başı hem sonu olan en uzun kısmı (kendisi hariç). O(m)
int[] buildLps(String p) {
  var lps = new int[p.length()];
  int k = 0; // şu ana kadar uyuşan uzunluk
  for (int i = 1; i < p.length(); i++) {
    while (k > 0 && p.charAt(i) != p.charAt(k)) k = lps[k - 1]; // geri çekil
    if (p.charAt(i) == p.charAt(k)) k++;
    lps[i] = k;
  }
  return lps;
}

// p'nin text içinde başladığı bütün konumlar (örtüşenler dahil). O(n + m)
List<Integer> search(Reader text, String p) throws IOException {
  var found = new ArrayList<Integer>();
  if (p.isEmpty()) return found;
  int[] lps = buildLps(p);
  int k = 0;
  int ch;
  for (int i = 0; (ch = text.read()) != -1; i++) { // metin tek yönde okunur, geri dönülmez
    while (k > 0 && ch != p.charAt(k)) k = lps[k - 1];
    if (ch == p.charAt(k)) k++;
    if (k == p.length()) {
      found.add(i - k + 1);
      k = lps[k - 1]; // örtüşen eşleşmeler için devam
    }
  }
  return found;
}

// s, küçük bir parçanın tekrarı mı? Öyleyse o parça, değilse null.
String repeatedUnit(String s) {
  if (s.isEmpty()) return null;
  int last = buildLps(s)[s.length() - 1];
  int unit = s.length() - last;
  return last > 0 && s.length() % unit == 0 ? s.substring(0, unit) : null;
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() throws IOException {
  check(Arrays.equals(buildLps("ABABC"), new int[] {0, 0, 1, 2, 0})); // dersteki tablo
  check(Arrays.equals(buildLps("AABAA"), new int[] {0, 1, 0, 1, 2}));

  check(search(new StringReader("ABABABC"), "ABABC").equals(List.of(2)));
  check(search(new StringReader("AAAA"), "AA").equals(List.of(0, 1, 2)));
  check(search(new StringReader("merhaba"), "xyz").isEmpty());
  check(search(new StringReader("kısa"), "çok uzun kelime").isEmpty());

  // Uzun metin: 100.000 harf boyunca bir kez bile geri dönülmez.
  var text = new StringReader("A".repeat(100_000) + "B");
  check(search(text, "A".repeat(50) + "B").equals(List.of(99_950)));

  check("AB".equals(repeatedUnit("ABABAB")));
  check(repeatedUnit("ABABA") == null);
  IO.println("tamam");
}
