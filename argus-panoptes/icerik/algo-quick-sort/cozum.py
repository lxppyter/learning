import random


def partition(a, lo, hi):
    """Üçe ayırma: [lo, lt) küçük, [lt, gt] eşit, (gt, hi] büyük. O(hi - lo)"""
    pivot = a[random.randint(lo, hi)]  # rastgele pivot: sıralı girdi sorun olmaz
    lt, i, gt = lo, lo, hi
    while i <= gt:
        if a[i] < pivot:
            a[lt], a[i] = a[i], a[lt]
            lt += 1
            i += 1
        elif a[i] > pivot:
            a[i], a[gt] = a[gt], a[i]
            gt -= 1  # i ilerlemez: gelen elemana bakılmadı
        else:
            i += 1
    return lt, gt


def quick_sort(a, lo=0, hi=None):
    """Yerinde sıralar. Ortalama O(n log n)."""
    if hi is None:
        hi = len(a) - 1
    while lo < hi:
        lt, gt = partition(a, lo, hi)
        # Küçük tarafa recursive in, büyüğüne döngüyle devam et: derinlik O(log n).
        if lt - lo < hi - gt:
            quick_sort(a, lo, lt - 1)
            lo = gt + 1
        else:
            quick_sort(a, gt + 1, hi)
            hi = lt - 1


def quick_select(items, k):
    """k'ıncı en küçük eleman (k = 0 en küçük). Ortalama O(n)."""
    if not 0 <= k < len(items):
        raise IndexError("k array'in dışında")
    a, lo, hi = list(items), 0, len(items) - 1
    while True:
        lt, gt = partition(a, lo, hi)
        if k < lt:
            hi = lt - 1
        elif k > gt:
            lo = gt + 1
        else:
            return a[k]  # k eşitlerin arasında


if __name__ == "__main__":
    a = [7, 2, 9, 4, 5]
    quick_sort(a)
    assert a == [2, 4, 5, 7, 9]
    empty = []
    quick_sort(empty)
    assert empty == []

    n = 20_000
    for data in (list(range(n)), list(range(n, 0, -1)), [(i * 7919) % n for i in range(n)], [7] * n):
        want = sorted(data)
        quick_sort(data)  # sıralı, ters ve eşit elemanlı girdi de hızlı
        assert data == want

    assert quick_select([7, 2, 9, 4, 5], 0) == 2
    assert quick_select([7, 2, 9, 4, 5], 2) == 5  # median
    assert quick_select([3, 3, 3, 1], 1) == 3
    try:
        quick_select([1], 1)
        raise AssertionError("IndexError bekleniyordu")
    except IndexError:
        pass
    print("tamam")
