import heapq
import statistics


class MedianStream:
    def __init__(self):
        self.low = []  # küçük yarı; heapq min-heap olduğu için değerler eksi saklanır
        self.high = []  # büyük yarı, root'u en küçüğü

    def add(self, x):
        """O(log n)"""
        biggest_low = -heapq.heappushpop(self.low, -x)
        heapq.heappush(self.high, biggest_low)  # her küçük <= her büyük
        if len(self.high) > len(self.low):  # boyut dengesi
            heapq.heappush(self.low, -heapq.heappop(self.high))

    def median(self):
        """O(1); henüz veri yoksa None."""
        if not self.low:
            return None
        if len(self.low) > len(self.high):
            return -self.low[0]
        return (-self.low[0] + self.high[0]) / 2


if __name__ == "__main__":
    m = MedianStream()
    assert m.median() is None
    seen = []
    for x in [5, 15, 1, 3]:
        m.add(x)
        seen.append(m.median())
    assert seen == [5, 10, 5, 4]  # dersteki tablo

    # Her adımda standart kütüphanenin bulduğu median'la karşılaştır.
    s, values = MedianStream(), []
    for i in range(1000):
        x = (i * 7919) % 101  # tekrarlar da var
        s.add(x)
        values.append(x)
        assert s.median() == statistics.median(values)
    print("tamam")
