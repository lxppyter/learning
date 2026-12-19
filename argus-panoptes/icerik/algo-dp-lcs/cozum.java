// f[i][j]: a'nın ilk i, b'nin ilk j elemanının en uzun ortak kısmı. O(n · m)
int[][] lcsTable(List<String> a, List<String> b) {
  var f = new int[a.size() + 1][b.size() + 1];
  for (int i = 1; i <= a.size(); i++) {
    for (int j = 1; j <= b.size(); j++) {
      boolean same = a.get(i - 1).equals(b.get(j - 1));
      f[i][j] = same ? f[i - 1][j - 1] + 1 : Math.max(f[i - 1][j], f[i][j - 1]);
    }
  }
  return f;
}

// "  x" değişmedi, "- x" silindi, "+ x" eklendi
List<String> diff(List<String> a, List<String> b) {
  var f = lcsTable(a, b);
  var out = new ArrayList<String>();
  int i = a.size(), j = b.size();
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && a.get(i - 1).equals(b.get(j - 1))) {
      out.add("  " + a.get(i - 1));
      i--;
      j--;
    } else if (j > 0 && (i == 0 || f[i][j - 1] >= f[i - 1][j])) {
      out.add("+ " + b.get(--j));
    } else {
      out.add("- " + a.get(--i));
    }
  }
  return out.reversed();
}

// a'yı b'ye çevirmek için en az silme, ekleme ve değiştirme. O(n · m) süre, O(m) alan
int editDistance(String a, String b) {
  var prev = new int[b.length() + 1];
  for (int j = 0; j <= b.length(); j++) prev[j] = j; // boştan b'ye: j ekleme
  for (int i = 1; i <= a.length(); i++) {
    var row = new int[b.length() + 1];
    row[0] = i; // boşa inmek: i silme
    for (int j = 1; j <= b.length(); j++) {
      int replace = prev[j - 1] + (a.charAt(i - 1) == b.charAt(j - 1) ? 0 : 1);
      row[j] = Math.min(replace, Math.min(prev[j] + 1, row[j - 1] + 1));
    }
    prev = row;
  }
  return prev[b.length()];
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  var kalem = List.of("K", "A", "L", "E", "M");
  var kemal = List.of("K", "E", "M", "A", "L");
  check(lcsTable(kalem, kemal)[5][5] == 3);
  check(lcsTable(List.of("A", "B", "C", "B"), List.of("B", "D", "C", "B"))[4][4] == 3);
  check(lcsTable(List.of(), kalem)[0][5] == 0);

  check(diff(kalem, kemal).equals(List.of("  K", "- A", "- L", "  E", "  M", "+ A", "+ L")));
  var after = List.of("sıfır", "bir", "iki");
  check(diff(List.of("bir", "iki"), after).equals(List.of("+ sıfır", "  bir", "  iki")));
  check(diff(List.of("bir"), List.of()).equals(List.of("- bir")));

  check(editDistance("kitten", "sitting") == 3);
  check(editDistance("", "abc") == 3);
  IO.println("tamam");
}
