def pair_with_sum(a, target):
    """Sıralı array'de toplamı target olan çiftin index'leri. O(n) süre, O(1) alan"""
    lo, hi = 0, len(a) - 1
    while lo < hi:
        total = a[lo] + a[hi]
        if total == target:
            return lo, hi
        if total < target:
            lo += 1  # a[lo], kalan en büyükle bile yetmedi
        else:
            hi -= 1  # a[hi], kalan en küçükle bile fazla
    return None


def dedupe(a):
    """Sıralı array'den tekrarları yerinde siler, yeni uzunluğu döndürür."""
    write = 0
    for x in a:
        if write == 0 or x != a[write - 1]:
            a[write] = x
            write += 1
    return write


def three_sum(nums):
    """Toplamı 0 olan farklı üçlüler. O(n²)"""
    a, out = sorted(nums), []
    for i in range(len(a) - 2):
        if i > 0 and a[i] == a[i - 1]:
            continue  # aynı ilk eleman
        lo, hi = i + 1, len(a) - 1
        while lo < hi:
            total = a[i] + a[lo] + a[hi]
            if total < 0:
                lo += 1
            elif total > 0:
                hi -= 1
            else:
                out.append([a[i], a[lo], a[hi]])
                lo += 1
                while lo < hi and a[lo] == a[lo - 1]:
                    lo += 1  # aynı ikinci eleman
    return out


if __name__ == "__main__":
    assert pair_with_sum([5, 20, 35, 45, 60, 80, 110], 100) == (1, 5)  # 20 + 80
    assert pair_with_sum([1, 4, 6, 8, 11], 14) == (2, 3)
    assert pair_with_sum([50], 100) is None  # kendisiyle eşleşmez
    assert pair_with_sum([1, 2, 3], 100) is None

    a = [1, 1, 2, 2, 3]
    assert dedupe(a) == 3
    assert a[:3] == [1, 2, 3]
    assert dedupe([]) == 0

    assert three_sum([-1, 0, 1, 2, -1, -4]) == [[-1, -1, 2], [-1, 0, 1]]
    assert three_sum([0, 0, 0, 0]) == [[0, 0, 0]]
    assert three_sum([1, 2, 3]) == []
    print("tamam")
