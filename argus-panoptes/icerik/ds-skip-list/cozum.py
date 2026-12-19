import math
import random

MAX_LEVEL = 16


class SkipNode:
    __slots__ = ("val", "next")

    def __init__(self, val, levels):
        self.val = val
        self.next = [None] * levels  # next[k]: k'inci kattaki sağ neighbor


class SkipList:
    def __init__(self, seed=42):
        self.head = SkipNode(-math.inf, MAX_LEVEL)
        self.levels = 1
        self.rng = random.Random(seed)  # sabit tohum: deneme hep aynı sonucu verir

    def _find_prev(self, val):
        """Her katta val'den küçük olan son node'u bulur. Ortalama O(log n)."""
        update = [self.head] * MAX_LEVEL
        n = self.head
        for k in range(self.levels - 1, -1, -1):
            while n.next[k] is not None and n.next[k].val < val:
                n = n.next[k]
            update[k] = n  # bu kattan aşağı iniyoruz
        return update

    def has(self, val):
        n = self._find_prev(val)[0].next[0]
        return n is not None and n.val == val

    def insert(self, val):
        update = self._find_prev(val)
        after = update[0].next[0]
        if after is not None and after.val == val:
            return False
        levels = 1
        while levels < MAX_LEVEL and self.rng.random() < 0.5:  # yazı gelene kadar yukarı
            levels += 1
        self.levels = max(self.levels, levels)
        node = SkipNode(val, levels)
        for k in range(levels):
            node.next[k] = update[k].next[k]
            update[k].next[k] = node
        return True

    def remove(self, val):
        update = self._find_prev(val)
        node = update[0].next[0]
        if node is None or node.val != val:
            return False
        for k in range(len(node.next)):
            update[k].next[k] = node.next[k]
        while self.levels > 1 and self.head.next[self.levels - 1] is None:
            self.levels -= 1
        return True

    def range(self, lo, hi):
        """lo ≤ değer ≤ hi: başlangıcı bul, kat 0'da sağa yürü. O(log n + k)"""
        out, n = [], self._find_prev(lo)[0].next[0]
        while n is not None and n.val <= hi:
            out.append(n.val)
            n = n.next[0]
        return out


if __name__ == "__main__":
    s = SkipList()
    for v in [17, 3, 25, 9, 6, 26, 12, 19]:
        s.insert(v)
    assert s.range(0, 100) == [3, 6, 9, 12, 17, 19, 25, 26]
    assert s.has(19) and not s.has(20)
    assert not s.insert(19)  # tekrar yok
    assert s.range(9, 19) == [9, 12, 17, 19]
    assert s.remove(17) and not s.remove(17)
    assert s.range(9, 19) == [9, 12, 19]

    big = SkipList()
    for i in range(10_000):  # sıralı girdi sorun değil
        big.insert(i)
    assert all(big.remove(i) for i in range(0, 10_000, 2))
    assert len(big.range(0, 10_000)) == 5000
    assert big.has(4001) and not big.has(4000)
    print("tamam")
