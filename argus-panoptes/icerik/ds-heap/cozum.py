import heapq


class MinHeap:
    """Array tabanlı min-heap. i'nin child'ları 2i+1 ve 2i+2, parent'ı (i-1)//2."""

    def __init__(self, items=()):
        # Verilen listeden O(n)'de heap kurar (heapify).
        self.a = list(items)
        for i in range(len(self.a) // 2 - 1, -1, -1):
            self._sift_down(i)

    def __len__(self):
        return len(self.a)

    def peek(self):  # O(1)
        return self.a[0] if self.a else None

    # O(log n): sona koy, parent'ından küçük olduğu sürece yukarı kaydır.
    def push(self, x):
        a = self.a
        a.append(x)
        i = len(a) - 1
        while i > 0:
            p = (i - 1) // 2
            if a[p] <= a[i]:
                break
            a[p], a[i] = a[i], a[p]
            i = p

    # O(log n): root'u al, son elemanı root'a taşı, aşağı kaydır.
    def pop(self):
        if not self.a:
            return None
        top, last = self.a[0], self.a.pop()
        if self.a:
            self.a[0] = last
            self._sift_down(0)
        return top

    # Child'larının küçüğünden büyük olduğu sürece onunla yer değiştir.
    def _sift_down(self, i):
        a, n = self.a, len(self.a)
        while True:
            l, r, smallest = 2 * i + 1, 2 * i + 2, i
            if l < n and a[l] < a[smallest]:
                smallest = l
            if r < n and a[r] < a[smallest]:
                smallest = r
            if smallest == i:
                return
            a[i], a[smallest] = a[smallest], a[i]
            i = smallest


def top_k(nums, k):
    """En büyük k sayı: k boyutlu min-heap, O(n log k). heapq ile."""
    h = []
    for x in nums:
        heapq.heappush(h, x)
        if len(h) > k:
            heapq.heappop(h)
    return sorted(h, reverse=True)


if __name__ == "__main__":
    h = MinHeap()
    for x in [5, 3, 8, 1]:
        h.push(x)
    assert h.a == [1, 3, 8, 5]  # dersteki soru

    built = MinHeap([9, 4, 7, 1, 8, 2, 6])
    assert [built.pop() for _ in range(7)] == [1, 2, 4, 6, 7, 8, 9]
    assert built.pop() is None

    assert top_k([3, 1, 9, 4, 7, 2, 8], 3) == [9, 8, 7]
    print("tamam")
