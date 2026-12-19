from math import comb

# C(n, k) dilde hazır: math.comb(n, k). Aşağıdaki, nasıl hesaplandığını gösterir.


def choose(n, k):
    """n seçenekten k tanesi, sıra önemsiz. O(k)"""
    if not 0 <= k <= n:
        return 0
    result = 1
    for i in range(1, min(k, n - k) + 1):
        result = result * (n - i + 1) // i  # bölme hep tam çıkar
    return result


MOD = 1_000_000_007


def choose_mod(n, k):
    """C(n, k) mod 1.000.000.007: bölmek yerine tersiyle çarpar. n < MOD olmalı. O(k)"""
    if not 0 <= k <= n:
        return 0
    top = bottom = 1
    for i in range(1, min(k, n - k) + 1):
        top = top * (n - i + 1) % MOD
        bottom = bottom * i % MOD
    return top * pow(bottom, MOD - 2, MOD) % MOD


def next_permutation(nums):
    """Listeyi bir sonraki sıralamaya çevirir; son sıralamadaysa False döner. O(n)"""
    i = len(nums) - 2
    while i >= 0 and nums[i] >= nums[i + 1]:
        i -= 1  # düşüşün bozulduğu yer
    if i < 0:
        return False
    j = len(nums) - 1
    while nums[j] <= nums[i]:
        j -= 1  # sağdaki, nums[i]'den büyük en küçük
    nums[i], nums[j] = nums[j], nums[i]
    nums[i + 1 :] = reversed(nums[i + 1 :])
    return True


if __name__ == "__main__":
    assert choose(10, 3) == 120
    assert choose(34, 17) == 2333606220  # 32 bit'e sığmaz
    assert choose(5, 0) == 1
    assert choose(3, 5) == 0
    assert choose(60, 25) == comb(60, 25)
    assert choose_mod(10, 3) == 120
    assert choose_mod(1000, 500) == comb(1000, 500) % MOD == 159835829

    order = [1, 3, 5, 4, 2]
    assert next_permutation(order)
    assert order == [1, 4, 2, 3, 5]
    assert not next_permutation([3, 2, 1])
    digits, count = [1, 2, 3, 4, 5], 1
    while next_permutation(digits):
        count += 1
    assert count == 120  # 5!
    print("tamam")
