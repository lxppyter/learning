def sort_and_count(nums):
    """(sıralı hâli, ters çift sayısı). O(n log n)"""
    if len(nums) <= 1:
        return nums, 0
    mid = len(nums) // 2
    left, a = sort_and_count(nums[:mid])
    right, b = sort_and_count(nums[mid:])

    merged, inversions, i = [], a + b, 0
    for x in right:
        while i < len(left) and left[i] <= x:
            merged.append(left[i])
            i += 1
        inversions += len(left) - i  # solda kalan herkes x'ten büyük
        merged.append(x)
    return merged + left[i:], inversions


def solve(nums, lo, hi):
    """nums[lo:hi] için (toplam, baştan en iyi, sondan en iyi, en iyi parça). O(n)"""
    if hi - lo == 1:
        return (nums[lo],) * 4
    mid = (lo + hi) // 2
    a_sum, a_prefix, a_suffix, a_best = solve(nums, lo, mid)
    b_sum, b_prefix, b_suffix, b_best = solve(nums, mid, hi)
    return (
        a_sum + b_sum,
        max(a_prefix, a_sum + b_prefix),
        max(b_suffix, b_sum + a_suffix),
        max(a_best, b_best, a_suffix + b_prefix),  # son seçenek ortayı aşar
    )


def max_subarray(nums):
    """Toplamı en büyük olan parça. Liste boş olmamalı."""
    return solve(nums, 0, len(nums))[3]


if __name__ == "__main__":
    assert sort_and_count([3, 1, 4, 2]) == ([1, 2, 3, 4], 3)
    assert sort_and_count([2, 2, 2])[1] == 0  # eşit çift ters değildir
    assert sort_and_count([]) == ([], 0)
    assert sort_and_count(list(range(5000, 0, -1)))[1] == 5000 * 4999 // 2

    assert max_subarray([2, -5, 4, -1, 3, -6]) == 6
    assert max_subarray([-3, -1, -2]) == -1
    assert max_subarray([5]) == 5
    print("tamam")
