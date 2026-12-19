// Değerler 0 ile max arasında. Karşılaştırma yok, sayma var: O(n + max)
int[] countingSort(int[] nums, int max) {
  var counts = new int[max + 1];
  for (int x : nums) counts[x]++;
  var out = new int[nums.length];
  int at = 0;
  for (int value = 0; value <= max; value++) {
    Arrays.fill(out, at, at + counts[value], value);
    at += counts[value];
  }
  return out;
}

// Negatif olmayan tam sayılar, en sağdaki basamaktan başlayarak. O(basamak · n)
int[] radixSort(int[] nums) {
  int max = Arrays.stream(nums).max().orElse(0);
  for (long unit = 1; unit <= max; unit *= 10) { // int olsaydı son çarpmada taşabilirdi
    var start = new int[11]; // start[d]: basamağı d olanların yazılacağı ilk yer
    for (int x : nums) start[digit(x, unit) + 1]++;
    for (int d = 0; d < 10; d++) start[d + 1] += start[d];
    var out = new int[nums.length];
    for (int x : nums) out[start[digit(x, unit)]++] = x; // geliş sırasıyla yaz: stable kalır
    nums = out;
  }
  return nums;
}

int digit(int x, long unit) {
  return (int) (x / unit % 10);
}

record Student(String name, int score) {}

// Puana göre büyükten küçüğe, eşitse ada göre. O(n log n)
List<String> ranking(List<Student> students) {
  var order = Comparator.comparingInt(Student::score).reversed().thenComparing(Student::name);
  return students.stream().sorted(order).map(Student::name).toList();
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  check(Arrays.equals(countingSort(new int[] {3, 1, 3, 0, 1, 3}, 3), new int[] {0, 1, 1, 3, 3, 3}));
  check(countingSort(new int[0], 120).length == 0);

  int[] sorted = radixSort(new int[] {170, 45, 75, 90, 802, 24, 2, 66});
  check(Arrays.equals(sorted, new int[] {2, 24, 45, 66, 75, 90, 170, 802}));
  check(Arrays.equals(radixSort(new int[] {0, 0}), new int[] {0, 0}));

  int[] many = IntStream.range(0, 50_000).map(i -> (int) (i * 7919L % 100_003)).toArray();
  check(Arrays.equals(radixSort(many), Arrays.stream(many).sorted().toArray()));

  var students = List.of(new Student("Ece", 85), new Student("Can", 90), new Student("Ada", 85));
  check(ranking(students).equals(List.of("Can", "Ada", "Ece")));
  IO.println("tamam");
}
