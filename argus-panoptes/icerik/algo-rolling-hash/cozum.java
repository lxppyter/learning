final long BASE = 911_383;
final long MOD = 67_108_859; // asal

// Uzunluğu m olan her parçanın hash'i. O(n)
long[] hashes(String text, int m) {
  if (m > text.length()) return new long[0];
  long hash = 0, power = 1; // power: BASE^m
  for (int i = 0; i < m; i++) {
    hash = (hash * BASE + text.charAt(i)) % MOD;
    power = power * BASE % MOD;
  }
  var out = new long[text.length() - m + 1];
  out[0] = hash;
  for (int i = m; i < text.length(); i++) {
    long leaving = text.charAt(i - m) * power % MOD;
    hash = (hash * BASE + text.charAt(i) + MOD - leaving) % MOD;
    out[i - m + 1] = hash;
  }
  return out;
}

// word'ün metindeki ilk yeri, yoksa -1. Ortalama O(n + m)
int find(String text, String word) {
  int m = word.length();
  long target = hashes(word, m)[0];
  long[] all = hashes(text, m);
  for (int i = 0; i < all.length; i++) {
    if (all[i] == target && text.startsWith(word, i)) return i; // harflere de bak
  }
  return -1;
}

// İki metnin, uzunluğu m olan ortak bir parçası; yoksa null
String sharedPiece(String a, String b, int m) {
  var starts = new HashMap<Long, List<Integer>>();
  long[] inA = hashes(a, m), inB = hashes(b, m);
  for (int i = 0; i < inA.length; i++) {
    starts.computeIfAbsent(inA[i], h -> new ArrayList<>()).add(i);
  }
  for (int i = 0; i < inB.length; i++) {
    String piece = b.substring(i, i + m);
    for (int s : starts.getOrDefault(inB[i], List.of())) {
      if (a.startsWith(piece, s)) return piece;
    }
  }
  return null;
}

// İki metnin en uzun ortak parçası. Ortalama O(n log n)
String longestShared(String a, String b) {
  String best = "";
  int lo = 1, hi = Math.min(a.length(), b.length());
  while (lo <= hi) {
    int mid = (lo + hi) / 2;
    String piece = sharedPiece(a, b, mid);
    if (piece != null) {
      best = piece;
      lo = mid + 1; // daha uzunu da olabilir
    } else {
      hi = mid - 1;
    }
  }
  return best;
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  check(find("bir berber bir berbere", "berbere") == 15);
  check(find("abab", "ba") == 1);
  check(find("abc", "abcd") == -1);
  check(find("abc", "") == 0);

  check(longestShared("the red fox ran", "a red fox sat").equals(" red fox "));
  check(longestShared("abc", "xyz").isEmpty());
  check(longestShared("", "abc").isEmpty());

  var sb = new StringBuilder();
  for (int i = 0; i < 300; i++) sb.append("ab".charAt(i * i * 7 % 11 % 2));
  String text = sb.toString();
  for (int i = 0; i + 12 <= text.length(); i++) {
    String word = text.substring(i, i + 12);
    check(find(text, word) == text.indexOf(word)); // hazır aramayla aynı
  }
  IO.println("tamam");
}
