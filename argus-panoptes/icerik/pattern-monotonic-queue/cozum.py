from collections import deque


class MaxQueue:
    """Kayan pencerenin en büyüğünü hep başta tutar. İşlemler ortalama O(1)"""

    def __init__(self):
        self.items = deque()  # (index, değer), değerler büyükten küçüğe

    def push(self, index, value):
        while self.items and self.items[-1][1] <= value:
            self.items.pop()
        self.items.append((index, value))

    def expire(self, left):
        while self.items[0][0] < left:
            self.items.popleft()

    def max(self):
        return self.items[0][1]


def window_max(nums, k):
    """Boyu k olan her pencerenin en büyüğü. O(n)"""
    queue, out = MaxQueue(), []
    for i, x in enumerate(nums):
        queue.push(i, x)
        queue.expire(i - k + 1)
        if i >= k - 1:
            out.append(queue.max())
    return out


def longest_within(nums, limit):
    """En büyüğü ile en küçüğünün farkı limit'i aşmayan en uzun parça. O(n)"""
    highs, lows = MaxQueue(), MaxQueue()  # lows eksi işaretli: en büyüğü, en küçük değerdir
    left = best = 0
    for right, x in enumerate(nums):
        highs.push(right, x)
        lows.push(right, -x)
        while highs.max() + lows.max() > limit:
            left += 1
            highs.expire(left)
            lows.expire(left)
        best = max(best, right - left + 1)
    return best


if __name__ == "__main__":
    assert window_max([4, 2, 5, 3, 1, 2], 3) == [5, 5, 5, 3]
    assert window_max([4, 2, 5], 1) == [4, 2, 5]
    assert window_max([1, 2], 3) == []  # pencere hiç dolmadı
    assert longest_within([4, 2, 5, 3, 1, 2], 2) == 3  # 3, 1, 2
    assert longest_within([7, 7, 7], 0) == 3
    assert longest_within([], 5) == 0

    wave = [i * 7919 % 211 for i in range(500)]
    slow = [max(wave[i : i + 25]) for i in range(len(wave) - 24)]
    assert window_max(wave, 25) == slow  # basit çözümle aynı
    print("tamam")
