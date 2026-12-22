from itertools import accumulate


class RangeSum:
    """prefix[i] = ilk i elemanın toplamı; başta 0."""

    def __init__(self, a):
        self.prefix = [0, *accumulate(a)]

    def sum(self, l, r):
        """[l, r): l dahil, r hariç. O(1)"""
        return self.prefix[r] - self.prefix[l]


def count_with_sum(a, k):
    """Toplamı k olan parça sayısı. O(n), negatif sayılarla da çalışır."""
    seen = {0: 1}  # boş prefix: baştan başlayan parçalar için
    prefix = count = 0
    for x in a:
        prefix += x
        count += seen.get(prefix - k, 0)  # önce ara
        seen[prefix] = seen.get(prefix, 0) + 1  # sonra ekle
    return count


def apply_updates(n, updates):
    """Difference array: her güncelleme O(1), sonda tek geçiş. [l, r) aralığına delta ekler."""
    diff = [0] * (n + 1)
    for l, r, delta in updates:
        diff[l] += delta
        diff[r] -= delta
    return list(accumulate(diff[:n]))


class MatrixSum:
    """İki boyutlu: dikdörtgen toplamı O(1). Alt ve sağ sınırlar hariç."""

    def __init__(self, m):
        cols = len(m[0]) if m else 0
        self.p = [[0] * (cols + 1)]
        for r, row in enumerate(m):
            line = [0]
            for c, x in enumerate(row):
                line.append(x + line[c] + self.p[r][c + 1] - self.p[r][c])
            self.p.append(line)

    def sum(self, top, left, bottom, right):
        p = self.p
        return p[bottom][right] - p[top][right] - p[bottom][left] + p[top][left]


if __name__ == "__main__":
    s = RangeSum([3, 1, 4, 1, 5])
    assert s.sum(1, 4) == 6  # dersteki örnek
    assert s.sum(0, 5) == 14
    assert s.sum(2, 2) == 0

    assert count_with_sum([1, 2, 3, -3, 3], 3) == 5  # dersteki tablo
    assert count_with_sum([0, 0], 0) == 3
    assert count_with_sum([], 0) == 0

    assert apply_updates(5, [(1, 4, 10), (2, 5, 5)]) == [0, 10, 15, 15, 5]

    m = MatrixSum([[1, 2, 3], [4, 5, 6], [7, 8, 9]])
    assert m.sum(1, 1, 3, 3) == 28  # 5 + 6 + 8 + 9
    assert m.sum(0, 0, 3, 3) == 45
    print("tamam")
