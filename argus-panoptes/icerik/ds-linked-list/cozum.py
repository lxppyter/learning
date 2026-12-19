class Node:
    def __init__(self, value):
        self.value = value
        self.next = None


class LinkedList:
    """Tek yönlü linked list. tail'i tuttuğumuz için sona ekleme de O(1)."""

    def __init__(self):
        self.head = None
        self.tail = None
        self.size = 0

    # O(1)
    def push_front(self, value):
        node = Node(value)
        node.next = self.head
        self.head = node
        if self.tail is None:
            self.tail = node
        self.size += 1

    # O(1)
    def push_back(self, value):
        node = Node(value)
        if self.tail is None:
            self.head = self.tail = node
        else:
            self.tail.next = node
            self.tail = node
        self.size += 1

    # O(1)
    def pop_front(self):
        if self.head is None:
            return None
        value = self.head.value
        self.head = self.head.next
        if self.head is None:
            self.tail = None
        self.size -= 1
        return value

    # O(n): değeri bulmak için baştan yürür.
    def remove(self, value):
        # Sahte başlangıç node'u: baştaki node'u ayrı ele almamak için.
        dummy = Node(None)
        dummy.next = self.head
        prev = dummy
        while prev.next is not None and prev.next.value != value:
            prev = prev.next
        if prev.next is None:
            return False
        if prev.next is self.tail:
            self.tail = None if prev is dummy else prev
        prev.next = prev.next.next
        self.head = dummy.next
        self.size -= 1
        return True

    # O(n) zaman, O(1) alan: her okun yönünü çevirir.
    def reverse(self):
        prev, cur = None, self.head
        self.tail = cur
        while cur is not None:
            nxt = cur.next  # önce sakla, sonra çevir
            cur.next = prev
            prev, cur = cur, nxt
        self.head = prev

    def to_list(self):
        out, n = [], self.head
        while n is not None:
            out.append(n.value)
            n = n.next
        return out


if __name__ == "__main__":
    lst = LinkedList()
    lst.push_back(2)
    lst.push_back(3)
    lst.push_front(1)
    assert lst.to_list() == [1, 2, 3]

    lst.reverse()
    assert lst.to_list() == [3, 2, 1]
    assert lst.tail.value == 1

    assert lst.remove(1)  # son node'u sil: tail güncellenmeli
    assert lst.tail.value == 2
    lst.push_back(9)
    assert lst.to_list() == [3, 2, 9]
    assert not lst.remove(42)

    assert lst.pop_front() == 3
    assert lst.pop_front() == 2
    assert lst.pop_front() == 9
    assert lst.pop_front() is None
    assert lst.tail is None and lst.size == 0
    print("tamam")
