import math


class Node:
    def __init__(self, val):
        self.val, self.left, self.right = val, None, None


class BST:
    """Tekrar eden değerleri kabul etmeyen binary search tree."""

    def __init__(self):
        self.root = None

    # O(h): her adımda bir alt ağaç elenir.
    def has(self, val):
        n = self.root
        while n is not None:
            if val == n.val:
                return True
            n = n.left if val < n.val else n.right
        return False

    # O(h): aramayı yap, düştüğün boş yere koy.
    def insert(self, val):
        def insert_at(n):
            if n is None:
                return Node(val)
            if val < n.val:
                n.left = insert_at(n.left)
            elif val > n.val:
                n.right = insert_at(n.right)
            return n

        self.root = insert_at(self.root)

    # O(h): yaprak, tek çocuk ve iki çocuk durumları.
    def delete(self, val):
        def delete_at(n, v):
            if n is None:
                return None
            if v < n.val:
                n.left = delete_at(n.left, v)
            elif v > n.val:
                n.right = delete_at(n.right, v)
            else:
                if n.left is None:
                    return n.right  # yaprak ya da yalnız sağ çocuk
                if n.right is None:
                    return n.left  # yalnız sol çocuk
                succ = n.right  # iki çocuk: sağ alt ağacın en küçüğü
                while succ.left is not None:
                    succ = succ.left
                n.val = succ.val
                n.right = delete_at(n.right, succ.val)
            return n

        self.root = delete_at(self.root, val)

    # Inorder: sol, kendim, sağ → küçükten büyüğe.
    def inorder(self):
        out = []

        def walk(n):
            if n is not None:
                walk(n.left)
                out.append(n.val)
                walk(n.right)

        walk(self.root)
        return out

    def height(self, n="kök"):
        if n == "kök":
            n = self.root
        return 0 if n is None else 1 + max(self.height(n.left), self.height(n.right))


def is_valid_bst(n, lo=-math.inf, hi=math.inf):
    """Sınırları aşağı taşıyarak doğrular: her node atalarından gelen aralıkta olmalı."""
    if n is None:
        return True
    if not lo < n.val < hi:
        return False
    return is_valid_bst(n.left, lo, n.val) and is_valid_bst(n.right, n.val, hi)


if __name__ == "__main__":
    t = BST()
    for v in [8, 3, 10, 1, 6, 14, 4, 7, 13]:
        t.insert(v)
    assert t.inorder() == [1, 3, 4, 6, 7, 8, 10, 13, 14]
    assert t.has(7) and not t.has(5)
    assert is_valid_bst(t.root)

    t.delete(3)  # iki çocuk: yerine 4 geçer
    assert t.root.left.val == 4
    t.delete(14)  # tek çocuk
    t.delete(1)  # yaprak
    assert t.inorder() == [4, 6, 7, 8, 10, 13]
    assert is_valid_bst(t.root)

    # Yalnızca çocuklara bakan doğrulama bunu kaçırır: 4, 5'in sağ alt ağacında ama 5'ten küçük.
    bad = Node(5)
    bad.right = Node(6)
    bad.right.left = Node(4)
    assert not is_valid_bst(bad)

    s = BST()
    for i in range(1, 6):
        s.insert(i)
    assert s.height() == 5  # sıralı girdi: zincir
    print("tamam")
