def lowbit(i):
    """En sağdaki 1 bitinin değeri."""
    return i & -i


class Fenwick:
    """Toplam için Fenwick tree. Index'ler 1..n."""

    def __init__(self, items):
        # O(n): her yuva toplamını kendisini kapsayan bir sonraki yuvaya aktarır.
        self.t = [0, *items]
        for i in range(1, len(self.t)):
            up = i + lowbit(i)
            if up < len(self.t):
                self.t[up] += self.t[i]

    def add(self, i, delta):
        """i'inci elemanı delta kadar artır. O(log n)"""
        if i < 1:
            raise IndexError("index 1'den başlar")  # 0 sonsuz döngü olurdu
        while i < len(self.t):
            self.t[i] += delta
            i += lowbit(i)

    def prefix(self, i):
        """İlk i elemanın toplamı. O(log n)"""
        total = 0
        while i > 0:
            total += self.t[i]
            i -= lowbit(i)
        return total

    def range(self, l, r):
        """l ve r dahil."""
        return self.prefix(r) - self.prefix(l - 1)


def count_inversions(a):
    """Ters çift sayısı: i < j ama a[i] > a[j]. O(n log n)"""
    rank = {v: i for i, v in enumerate(sorted(set(a)), start=1)}  # değerleri 1..k'ye sıkıştır
    seen, count = Fenwick([0] * len(rank)), 0
    for i, x in enumerate(a):
        count += i - seen.prefix(rank[x])  # x'ten büyük olanlar
        seen.add(rank[x], 1)
    return count


if __name__ == "__main__":
    assert lowbit(12) == 4
    f = Fenwick([2, 1, 5, 3, 4, 7, 6])
    assert f.prefix(7) == 28
    assert f.range(3, 5) == 12
    f.add(5, 10)
    assert f.range(3, 5) == 22
    assert f.prefix(4) == 11  # 5'ten öncekiler değişmedi
    try:
        f.add(0, 1)
        raise AssertionError("IndexError bekleniyordu")
    except IndexError:
        pass

    assert count_inversions([3, 1, 2]) == 2
    assert count_inversions([1, 2, 3]) == 0
    assert count_inversions([5, 4, 3, 2, 1]) == 10
    assert count_inversions([2, 2, 1]) == 2  # eşitler ters çift değil
    print("tamam")
