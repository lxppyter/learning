import math
import operator


class SegmentTree:
    """Aşağıdan yukarı segment tree. combine birleşmeli bir işlem, identity etkisiz değeri."""

    def __init__(self, items, combine, identity):  # O(n)
        self.n = len(items)
        self.combine, self.identity = combine, identity
        self.t = [identity] * self.n + list(items)  # yapraklar t[n .. 2n-1]
        for i in range(self.n - 1, 0, -1):
            self.t[i] = combine(self.t[2 * i], self.t[2 * i + 1])

    def update(self, i, value):
        """O(log n): yaprağı değiştir, köke kadar yeniden hesapla."""
        p = i + self.n
        self.t[p] = value
        p //= 2
        while p > 0:
            self.t[p] = self.combine(self.t[2 * p], self.t[2 * p + 1])
            p //= 2

    def query(self, l, r):
        """[l, r): l dahil, r hariç. O(log n)"""
        left = right = self.identity
        a, b = l + self.n, r + self.n
        while a < b:
            if a & 1:  # sağ çocuk: tek başına al
                left = self.combine(left, self.t[a])
                a += 1
            if b & 1:
                b -= 1
                right = self.combine(self.t[b], right)
            a //= 2
            b //= 2
        return self.combine(left, right)


if __name__ == "__main__":
    s = SegmentTree([2, 1, 5, 3], operator.add, 0)
    assert s.query(0, 4) == 11
    assert s.query(1, 4) == 9  # dersteki tablo
    s.update(2, 10)
    assert s.query(1, 4) == 14
    assert s.query(2, 2) == 0  # boş aralık

    m = SegmentTree([4, 7, 2, 9, 5], min, math.inf)
    assert m.query(0, 2) == 4
    assert m.query(1, 5) == 2
    m.update(2, 8)
    assert m.query(1, 5) == 5

    # Düz taramayla karşılaştır: her uzunluk ve her aralık.
    for n in range(1, 18):
        a = [(i * 7919) % 31 for i in range(n)]
        t = SegmentTree(a, operator.add, 0)
        for l in range(n + 1):
            for r in range(l, n + 1):
                assert t.query(l, r) == sum(a[l:r])
    print("tamam")
