// Basit çözüm: bütün çiftler. O(n²), ama doğruluğundan emin olduğumuz ölçü
int[] twoSumSlow(int[] nums, int target) {
  for (int i = 0; i < nums.length; i++) {
    for (int j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] == target) return new int[] {i, j};
    }
  }
  return new int[0]; // yok
}

// Boşa iş gitti: "eşini daha önce gördüm mü?" sorusu O(1). Toplam O(n)
int[] twoSum(int[] nums, int target) {
  var seen = new HashMap<Integer, Integer>(); // sayı → index
  for (int j = 0; j < nums.length; j++) {
    Integer i = seen.get(target - nums[j]);
    if (i != null) return new int[] {i, j};
    seen.put(nums[j], j); // önce ara, sonra not et: eleman kendisiyle eşleşmez
  }
  return new int[0];
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  check(Arrays.equals(twoSum(new int[] {4, 9, 7, 2}, 9), new int[] {2, 3}));
  check(Arrays.equals(twoSum(new int[] {3, 3}, 6), new int[] {0, 1}));
  check(twoSum(new int[] {3}, 6).length == 0);
  check(twoSum(new int[0], 0).length == 0);

  // İki çözümü yarıştır: küçük, rastgele girdilerde ikisi de aynı şeyi söylemeli.
  var random = new Random(7);
  for (int round = 0; round < 2000; round++) {
    int[] nums = random.ints(random.nextInt(8), -10, 11).toArray();
    int target = random.nextInt(-10, 11);
    int[] fast = twoSum(nums, target);
    check(fast.length == twoSumSlow(nums, target).length);
    if (fast.length == 2) check(fast[0] < fast[1] && nums[fast[0]] + nums[fast[1]] == target);
  }
  IO.println("tamam");
}
