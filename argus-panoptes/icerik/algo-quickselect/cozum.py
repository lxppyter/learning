import random


def quickselect(nums, k):
    """Sıralansaydı index k'da duracak eleman. Verilen listeyi değiştirmez. Ortalama O(n)"""
    nums = list(nums)
    lo, hi = 0, len(nums) - 1
    while True:
        pivot = nums[random.randint(lo, hi)]
        # Üçe ayır: [lo, lt) küçükler, [lt, gt] eşitler, (gt, hi] büyükler
        lt, gt, i = lo, hi, lo
        while i <= gt:
            if nums[i] < pivot:
                nums[i], nums[lt] = nums[lt], nums[i]
                lt += 1
                i += 1
            elif nums[i] > pivot:
                nums[i], nums[gt] = nums[gt], nums[i]
                gt -= 1  # i ilerlemez: sağdan gelene daha bakılmadı
            else:
                i += 1
        if k < lt:
            hi = lt - 1
        elif k > gt:
            lo = gt + 1
        else:
            return pivot


def kth_largest(nums, k):
    return quickselect(nums, len(nums) - k)


def percentile(nums, p):
    """p: 1–100. Değerlerin en az yüzde p'si bu sayıdan küçük ya da ona eşit."""
    return quickselect(nums, (len(nums) * p + 99) // 100 - 1)  # yukarı yuvarla


if __name__ == "__main__":
    times = [7, 2, 9, 4, 3, 8]
    assert quickselect(times, 2) == 4
    assert kth_largest(times, 1) == 9
    assert times == [7, 2, 9, 4, 3, 8]  # liste değişmedi
    assert quickselect([5, 5, 5, 5], 3) == 5
    assert quickselect([1], 0) == 1

    latencies = [i * 7 % 1000 + 1 for i in range(1000)]  # karışık 1…1000
    assert percentile(latencies, 95) == 950
    expected = sorted(latencies)
    assert all(quickselect(latencies, k) == expected[k] for k in range(0, 1000, 37))
    print("tamam")
