// n seçenekten k tanesi, sıra önemsiz. O(k)
long choose(int n, int k) {
  if (k < 0 || k > n) return 0;
  long result = 1;
  for (int i = 1; i <= Math.min(k, n - k); i++) result = result * (n - i + 1) / i; // bölme hep tam çıkar
  return result;
}

final long MOD = 1_000_000_007;

long power(long base, long exp) {
  long result = 1;
  for (; exp > 0; exp >>= 1) {
    if ((exp & 1) == 1) result = result * base % MOD;
    base = base * base % MOD;
  }
  return result;
}

// C(n, k) mod 1.000.000.007: bölmek yerine tersiyle çarpar. n < MOD olmalı. O(k)
long chooseMod(int n, int k) {
  if (k < 0 || k > n) return 0;
  long top = 1, bottom = 1;
  for (int i = 1; i <= Math.min(k, n - k); i++) {
    top = top * (n - i + 1) % MOD;
    bottom = bottom * i % MOD;
  }
  return top * power(bottom, MOD - 2) % MOD;
}

void swap(int[] nums, int i, int j) {
  int t = nums[i];
  nums[i] = nums[j];
  nums[j] = t;
}

// Listeyi bir sonraki sıralamaya çevirir; son sıralamadaysa false döner. O(n)
boolean nextPermutation(int[] nums) {
  int i = nums.length - 2;
  while (i >= 0 && nums[i] >= nums[i + 1]) i--; // düşüşün bozulduğu yer
  if (i < 0) return false;
  int j = nums.length - 1;
  while (nums[j] <= nums[i]) j--; // sağdaki, nums[i]'den büyük en küçük
  swap(nums, i, j);
  for (int a = i + 1, b = nums.length - 1; a < b; a++, b--) swap(nums, a, b);
  return true;
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  check(choose(10, 3) == 120);
  check(choose(34, 17) == 2333606220L); // 32 bit'e sığmaz
  check(choose(5, 0) == 1);
  check(choose(3, 5) == 0);
  check(chooseMod(10, 3) == 120);
  check(chooseMod(1000, 500) == 159835829);

  int[] order = {1, 3, 5, 4, 2};
  check(nextPermutation(order));
  check(Arrays.equals(order, new int[] {1, 4, 2, 3, 5}));
  check(!nextPermutation(new int[] {3, 2, 1}));
  int[] digits = {1, 2, 3, 4, 5};
  int count = 1;
  while (nextPermutation(digits)) count++;
  check(count == 120); // 5!
  IO.println("tamam");
}
