class Node:
    __slots__ = ("value", "prev", "next")

    def __init__(self, value=None):
        self.value = value
        self.prev = self.next = None


class DoublyLinkedList:
    """İki sentinel node'lu doubly linked list: head ve tail hiçbir değer taşımaz."""

    def __init__(self):
        self.head, self.tail = Node(), Node()
        self.head.next, self.tail.prev = self.tail, self.head
        self.size = 0

    # a ile a.next arasına ekler. Önce yeni node'un okları, sonra neighbor'lar.
    def _insert_after(self, a, value):
        x, b = Node(value), a.next
        x.prev, x.next = a, b
        a.next = x
        b.prev = x
        self.size += 1
        return x

    def push_front(self, value):
        return self._insert_after(self.head, value)

    def push_back(self, value):
        return self._insert_after(self.tail.prev, value)

    # O(1): node öncekini bildiği için yürümeye gerek yok.
    def remove(self, x):
        x.prev.next = x.next
        x.next.prev = x.prev
        x.prev = x.next = None  # iki kez çıkarılmaya karşı bağları temizle
        self.size -= 1
        return x.value

    def pop_front(self):
        return None if self.size == 0 else self.remove(self.head.next)

    def pop_back(self):
        return None if self.size == 0 else self.remove(self.tail.prev)

    def to_list(self):
        out, n = [], self.head.next
        while n is not self.tail:
            out.append(n.value)
            n = n.next
        return out

    def to_list_reversed(self):
        out, n = [], self.tail.prev
        while n is not self.head:
            out.append(n.value)
            n = n.prev
        return out


if __name__ == "__main__":
    lst = DoublyLinkedList()
    lst.push_back("B")
    c = lst.push_back("C")
    lst.push_front("A")
    assert lst.to_list() == ["A", "B", "C"]
    assert lst.to_list_reversed() == ["C", "B", "A"]  # geri yön de sağlam mı?

    assert lst.remove(c) == "C"  # elimizdeki node'u O(1)'de çıkar
    assert lst.to_list() == ["A", "B"]
    assert lst.to_list_reversed() == ["B", "A"]

    assert lst.pop_back() == "B"
    assert lst.pop_front() == "A"
    assert lst.pop_front() is None
    assert lst.size == 0 and lst.to_list() == []
    print("tamam")
