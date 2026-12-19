class Node:
    __slots__ = ("key", "value", "prev", "next")

    def __init__(self, key=None, value=None):
        self.key, self.value = key, value
        self.prev = self.next = None


class LRUCache:
    """Hash map (anahtar → node) + sentinel'li doubly linked list (en yeni başta)."""

    def __init__(self, capacity):
        self.capacity = capacity
        self.map = {}
        self.head, self.tail = Node(), Node()
        self.head.next, self.tail.prev = self.tail, self.head

    def _unlink(self, n):
        n.prev.next = n.next
        n.next.prev = n.prev

    def _push_front(self, n):
        n.prev, n.next = self.head, self.head.next
        self.head.next.prev = n
        self.head.next = n

    # O(1): bul ve en öne taşı. Okumak da kullanmaktır.
    def get(self, key):
        n = self.map.get(key)
        if n is None:
            return None
        self._unlink(n)
        self._push_front(n)
        return n.value

    # O(1): ekle ya da güncelle; yer yoksa sondakini at.
    def put(self, key, value):
        if self.capacity == 0:
            return
        if key in self.map:
            n = self.map[key]
            n.value = value
            self._unlink(n)
            self._push_front(n)
            return
        n = Node(key, value)
        self.map[key] = n
        self._push_front(n)
        if len(self.map) > self.capacity:
            oldest = self.tail.prev
            self._unlink(oldest)
            del self.map[oldest.key]  # node anahtarını bu yüzden taşıyor

    def keys(self):
        out, n = [], self.head.next
        while n is not self.tail:
            out.append(n.key)
            n = n.next
        return out


if __name__ == "__main__":
    c = LRUCache(2)  # dersteki tablo
    c.put(1, "A")
    c.put(2, "B")
    assert c.get(1) == "A"
    c.put(3, "C")  # 2 atılır
    assert c.get(2) is None
    c.put(4, "D")  # 1 atılır
    assert c.get(1) is None
    assert c.get(3) == "C"
    assert c.keys() == [3, 4]

    c.put(4, "D2")  # güncelleme: boyut artmaz
    assert c.keys() == [4, 3]
    assert c.get(4) == "D2"

    zero = LRUCache(0)
    zero.put(1, 1)
    assert zero.get(1) is None

    # Kısa yol: OrderedDict aynı davranışı hazır verir.
    from collections import OrderedDict
    od = OrderedDict([(1, "A"), (2, "B")])
    od.move_to_end(1)
    od[3] = "C"
    od.popitem(last=False)  # en eskiyi at
    assert list(od) == [1, 3]
    print("tamam")
