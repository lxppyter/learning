class Queue:
    """Ring buffer queue: elemanlar yerinde kalır, baş ilerler."""

    def __init__(self, capacity=4):
        self._buf = [None] * capacity
        self._head = 0
        self._count = 0

    def __len__(self):
        return self._count

    # O(1) ortalama
    def enqueue(self, x):
        if self._count == len(self._buf):
            self._grow()
        self._buf[(self._head + self._count) % len(self._buf)] = x
        self._count += 1

    # O(1)
    def dequeue(self):
        if self._count == 0:
            return None
        x = self._buf[self._head]
        self._buf[self._head] = None
        self._head = (self._head + 1) % len(self._buf)
        self._count -= 1
        return x

    def peek(self):
        return None if self._count == 0 else self._buf[self._head]

    # Elemanları head'den başlayarak sırayla yeni array'in başına kopyalar.
    def _grow(self):
        n = len(self._buf)
        self._buf = [self._buf[(self._head + i) % n] for i in range(self._count)] + [None] * n
        self._head = 0


if __name__ == "__main__":
    q = Queue(4)
    for x in "ABC":
        q.enqueue(x)
    assert q.dequeue() == "A"
    q.enqueue("D")
    q.enqueue("E")  # halka başa döner
    assert q.dequeue() == "B"
    q.enqueue("F")
    q.enqueue("G")  # dolu: büyür, sıra korunmalı
    assert len(q) == 5
    assert [q.dequeue() for _ in range(5)] == ["C", "D", "E", "F", "G"]
    assert q.dequeue() is None

    big = Queue(1)
    for i in range(1000):
        big.enqueue(i)
    assert all(big.dequeue() == i for i in range(1000))

    # Gerçek kodda: collections.deque aynı işi hazır yapar.
    from collections import deque
    d = deque([1, 2])
    d.append(3)
    assert d.popleft() == 1
    print("tamam")
