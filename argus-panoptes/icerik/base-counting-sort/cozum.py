def counting_sort(nums, max_value):
    """Değerler 0 ile max_value arasında tam sayı. Karşılaştırma yok, sayma var: O(n + max_value)"""
    counts = [0] * (max_value + 1)
    for x in nums:
        counts[x] += 1
    return [value for value, count in enumerate(counts) for _ in range(count)]


def radix_sort(nums):
    """Negatif olmayan tam sayılar, en sağdaki basamaktan başlayarak. O(basamak · n)"""
    unit, biggest = 1, max(nums, default=0)
    while unit <= biggest:
        buckets = [[] for _ in range(10)]
        for x in nums:
            buckets[x // unit % 10].append(x)  # sona ekle: stable kalır
        nums = [x for bucket in buckets for x in bucket]
        unit *= 10
    return nums


def ranking(students):
    """(ad, puan) listesi: puana göre büyükten küçüğe, eşitse ada göre. O(n log n)"""
    return [name for name, _ in sorted(students, key=lambda s: (-s[1], s[0]))]


if __name__ == "__main__":
    assert counting_sort([3, 1, 3, 0, 1, 3], 3) == [0, 1, 1, 3, 3, 3]
    assert counting_sort([], 120) == []

    assert radix_sort([170, 45, 75, 90, 802, 24, 2, 66]) == [2, 24, 45, 66, 75, 90, 170, 802]
    assert radix_sort([0, 0]) == [0, 0]

    many = [i * 7919 % 100_003 for i in range(50_000)]
    assert radix_sort(many) == sorted(many)

    assert ranking([("Ece", 85), ("Can", 90), ("Ada", 85)]) == ["Can", "Ada", "Ece"]
    print("tamam")
