from bisect import bisect_left, bisect_right


def binary_search(a, x):
    """Kapalı aralık [lo, hi]. Bulursa index, yoksa -1. O(log n)"""
    lo, hi = 0, len(a) - 1
    while lo <= hi:
        mid = (lo + hi) // 2  # Python'da tam sayı taşmaz
        if a[mid] == x:
            return mid
        if a[mid] < x:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1


def lower_bound(a, x):
    """Yarı açık aralık [lo, hi). x'ten küçük olmayan ilk konum."""
    lo, hi = 0, len(a)
    while lo < hi:
        mid = (lo + hi) // 2
        if a[mid] < x:
            lo = mid + 1  # mid kesinlikle cevap değil
        else:
            hi = mid  # mid cevap olabilir
    return lo


def upper_bound(a, x):
    """x'ten büyük ilk konum."""
    lo, hi = 0, len(a)
    while lo < hi:
        mid = (lo + hi) // 2
        if a[mid] <= x:
            lo = mid + 1
        else:
            hi = mid
    return lo


def search_rotated(a, x):
    """Döndürülmüş sıralı array: iki yarıdan en az biri her zaman sıralıdır."""
    lo, hi = 0, len(a) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if a[mid] == x:
            return mid
        if a[lo] <= a[mid]:
            if a[lo] <= x < a[mid]:  # sol yarı sıralı ve x içinde
                hi = mid - 1
            else:
                lo = mid + 1
        elif a[mid] < x <= a[hi]:  # sağ yarı sıralı ve x içinde
            lo = mid + 1
        else:
            hi = mid - 1
    return -1


if __name__ == "__main__":
    a = [1, 3, 4, 6, 7, 8, 10, 13, 14]
    assert all(binary_search(a, x) == i for i, x in enumerate(a))
    assert binary_search(a, 11) == -1
    assert binary_search([], 1) == -1

    assert lower_bound([1, 3, 3, 3, 7], 3) == 1
    assert upper_bound([1, 3, 3, 3, 7], 3) == 4  # 4 - 1 = 3 tane 3 var
    assert lower_bound([2, 5, 5, 5, 9], 6) == 4
    assert lower_bound([1, 2], 99) == 2  # hepsi küçük: array'in sonu
    for x in range(16):  # hazır sürümlerle aynı sonuç
        assert lower_bound(a, x) == bisect_left(a, x)
        assert upper_bound(a, x) == bisect_right(a, x)

    r = [6, 7, 9, 1, 3, 4]
    assert all(search_rotated(r, x) == i for i, x in enumerate(r))
    assert search_rotated(r, 5) == -1
    print("tamam")
