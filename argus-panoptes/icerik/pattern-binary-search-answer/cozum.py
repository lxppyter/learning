import math


def first_true(lo, hi, ok):
    """[lo, hi] içinde ok(x) doğru olan ilk x. ok: hayır … hayır evet … evet; hi'da doğru olmalı."""
    while lo < hi:
        mid = (lo + hi) // 2
        if ok(mid):
            hi = mid  # mid cevap olabilir, tut
        else:
            lo = mid + 1
    return lo


def days_needed(weights, capacity):
    """Verilen kapasiteyle, sırayı bozmadan kaç gün sürer? O(n)"""
    days, load = 1, 0
    for w in weights:
        if load + w > capacity:
            days, load = days + 1, 0  # sığmadı: yeni gün
        load += w
    return days


def min_capacity(weights, days):
    """days günde taşıyan en küçük kapasite. O(n log toplam)"""
    return first_true(max(weights), sum(weights), lambda c: days_needed(weights, c) <= days)


def max_min_distance(positions, count):
    """Sıralı konumlara count istasyon: aralarındaki en küçük mesafe en fazla kaç olabilir?"""

    def fits(d):
        placed, last = 1, positions[0]
        for x in positions:
            if x - last >= d:
                placed, last = placed + 1, x
        return placed >= count

    # "Son evet", "ilk hayır"ın bir eksiğidir.
    return first_true(1, positions[-1] - positions[0] + 1, lambda d: not fits(d)) - 1


def int_sqrt(x):
    """x'in karekökünün tam kısmı."""
    return first_true(0, x + 1, lambda r: r * r > x) - 1


if __name__ == "__main__":
    weights = [3, 2, 2, 4, 1, 4]
    assert [days_needed(weights, c) for c in (4, 5, 6, 8, 9)] == [5, 4, 3, 3, 2]  # dersteki tablo
    assert min_capacity(weights, 3) == 6
    assert min_capacity(weights, 4) == 5
    assert min_capacity(weights, 1) == 16
    assert min_capacity(weights, 6) == 4

    assert max_min_distance([1, 2, 4, 8, 9], 3) == 3  # 1, 4, 8
    assert max_min_distance([1, 100], 2) == 99

    assert all(int_sqrt(x) == math.isqrt(x) for x in [*range(200), 10**18])
    print("tamam")
