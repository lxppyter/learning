from collections import Counter


def subset_sums(items):
    """Bütün seçimlerin toplamları (boş seçim dahil). O(2ⁿ)"""
    sums = [0]
    for x in items:
        sums += [s + x for s in sums]  # x'siz ve x'li
    return sums


def halves(items):
    mid = len(items) // 2
    return subset_sums(items[:mid]), subset_sums(items[mid:])


def best_fit(sizes, capacity):
    """Kapasiteyi aşmayan en büyük toplam. O(2^(n/2) · n)"""
    left, right = map(sorted, halves(sizes))
    best, j = 0, len(right) - 1
    for total in left:
        while j >= 0 and total + right[j] > capacity:  # sol büyüdükçe sağ küçülür
            j -= 1
        if j < 0:
            break
        best = max(best, total + right[j])
    return best


def count_subsets(nums, target):
    """Toplamı tam hedef olan kaç seçim var? Ortalama O(2^(n/2))"""
    left, right = halves(nums)
    seen = Counter(right)
    return sum(seen[target - total] for total in left)


if __name__ == "__main__":
    assert best_fit([8, 15, 21, 34], 50) == 49  # 15 + 34
    assert best_fit([60, 70], 50) == 0  # hiçbiri sığmıyor
    assert best_fit([], 50) == 0
    assert count_subsets([1, 2, 3, 4], 5) == 2
    assert count_subsets([1, -1, 2], 2) == 2  # {2} ve {1, -1, 2}
    assert count_subsets([], 0) == 1

    # 40 eleman: 1, 2, 4, 8… ile kapasiteye kadar her toplam kurulabilir
    powers = [2**i for i in range(40)]
    assert best_fit(powers, 123_456_789_012) == 123_456_789_012

    items = [i * 7919 % 211 + 1 for i in range(14)]
    for cap in range(0, 1500, 37):
        slow = max(s for s in subset_sums(items) if s <= cap)
        assert best_fit(items, cap) == slow  # hepsini denemekle aynı
    print("tamam")
