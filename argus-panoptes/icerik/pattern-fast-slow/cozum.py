class ListNode:
    def __init__(self, val, nxt=None):
        self.val, self.next = val, nxt


def cycle_start(head):
    """Cycle'ın başladığı node; cycle yoksa None. O(n) süre, O(1) alan"""
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
        if slow is fast:  # cycle var; girişini bul
            p = head
            while p is not slow:
                p, slow = p.next, slow.next
            return p
    return None  # hızlı olan sona vardı


def middle(head):
    """Ortadaki node; çift uzunlukta ikinci orta."""
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
    return slow


def is_happy(n):
    """Rakam kareleri toplamı 1'e ulaşıyor mu? Liste yok, ama yol var."""

    def step(x):
        return sum(int(d) ** 2 for d in str(x))

    slow, fast = step(n), step(step(n))
    while slow != fast:
        slow, fast = step(slow), step(step(fast))
    return slow == 1  # 1 kendine döner, o da bir cycle'dır


def find_duplicate(a):
    """1..n arası değerli n + 1 eleman: tekrar eden değer, i -> a[i] yolunun cycle girişi."""
    slow, fast = a[0], a[a[0]]
    while slow != fast:
        slow, fast = a[slow], a[a[fast]]
    slow = 0
    while slow != fast:
        slow, fast = a[slow], a[fast]
    return slow


if __name__ == "__main__":
    def build(n):
        nodes = [ListNode(i + 1) for i in range(n)]
        for a, b in zip(nodes, nodes[1:]):
            a.next = b
        return nodes

    ring = build(5)
    ring[4].next = ring[2]  # 5 -> 3
    assert cycle_start(ring[0]).val == 3
    assert cycle_start(build(5)[0]) is None
    assert cycle_start(None) is None
    loop = ListNode(1)
    loop.next = loop
    assert cycle_start(loop) is loop

    assert middle(build(5)[0]).val == 3
    assert middle(build(4)[0]).val == 3
    assert middle(None) is None

    assert is_happy(19) and not is_happy(2)
    assert find_duplicate([1, 3, 4, 2, 2]) == 2
    assert find_duplicate([3, 1, 3, 4, 2]) == 3
    print("tamam")
