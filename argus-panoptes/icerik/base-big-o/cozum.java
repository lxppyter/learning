record Result(boolean found, int steps) {}

// Defne'nin ilk kodu: herkesi herkesle karşılaştır. O(n²) süre, O(1) bellek
Result hasDuplicateSlow(List<String> emails) {
  int steps = 0;
  for (int i = 0; i < emails.size(); i++) {
    for (int j = i + 1; j < emails.size(); j++) {
      steps++;
      if (emails.get(i).equals(emails.get(j))) return new Result(true, steps);
    }
  }
  return new Result(false, steps);
}

// Görülenleri sakla, her e-postaya bir kez bak. O(n) süre, O(n) bellek
Result hasDuplicate(List<String> emails) {
  var seen = new HashSet<String>();
  int steps = 0;
  for (String email : emails) {
    steps++;
    if (!seen.add(email)) return new Result(true, steps); // zaten vardı
  }
  return new Result(false, steps);
}

// n kaç kez ikiye bölününce 1'e iner? O(log n)
int halvings(int n) {
  int steps = 0;
  for (; n > 1; n /= 2) steps++;
  return steps;
}

// --- deneme ---
List<String> users(int n) {
  return IntStream.range(0, n).mapToObj(i -> "kullanici" + i + "@ornek.com").toList();
}

void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  check(hasDuplicateSlow(users(100)).equals(new Result(false, 4950)));
  check(hasDuplicate(users(100)).equals(new Result(false, 100)));

  // Girdi 10 katına çıkınca: biri yaklaşık 100 kat, diğeri tam 10 kat iş yapar.
  check(hasDuplicateSlow(users(1000)).steps() == 499_500);
  check(hasDuplicate(users(1000)).steps() == 1000);

  var twice = List.of("a", "b", "a");
  check(hasDuplicateSlow(twice).found() && hasDuplicate(twice).found());
  check(!hasDuplicate(List.of()).found());

  check(halvings(1000) == 9); // log₂ 1000 ≈ 9,97
  check(halvings(1_000_000) == 19);
  IO.println("tamam");
}
