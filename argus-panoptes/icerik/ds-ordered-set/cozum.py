from bisect import bisect_left

# Dilde hazır ordered set yok: sıralı liste ve bisect.
# Arama O(log n), araya ekleme O(n) ama tek bir blok kaydırma.


class Calendar:
    """Çakışmayan [start, end) rezervasyonları"""

    def __init__(self):
        self.starts = []
        self.ends = []  # ends[i], starts[i]'nin bitişi

    def book(self, start, end):
        i = bisect_left(self.starts, start)  # sonraki rezervasyon
        if i > 0 and self.ends[i - 1] > start:
            return False  # önceki daha bitmemiş
        if i < len(self.starts) and self.starts[i] < end:
            return False  # sonraki erken başlıyor
        self.starts.insert(i, start)
        self.ends.insert(i, end)
        return True


def nearest(values, x):
    """Sıralı listede x'e en yakın değer; eşit uzaklıkta küçük olan. Liste boşsa None. O(log n)"""
    i = bisect_left(values, x)
    neighbours = values[max(i - 1, 0) : i + 1]
    return min(neighbours, key=lambda v: abs(v - x), default=None)


if __name__ == "__main__":
    calendar = Calendar()
    assert calendar.book(13, 14)
    assert calendar.book(9, 11)
    assert calendar.book(17, 18)
    assert calendar.book(14, 16)  # önceki tam 14'te bitiyor
    assert not calendar.book(10, 12)  # önceki 11'de bitiyor
    assert not calendar.book(16, 18)  # sonraki 17'de başlıyor
    assert not calendar.book(9, 10)  # aynı anda başlıyor
    assert calendar.book(16, 17)  # araya tam oturuyor

    assert nearest([3, 8, 15], 10) == 8
    assert nearest([3, 8, 15], 13) == 15
    assert nearest([3, 9], 6) == 3  # eşit uzaklık: küçük olan
    assert nearest([3, 8], 1) == 3
    assert nearest([3, 8], 99) == 8
    assert nearest([], 5) is None
    print("tamam")
