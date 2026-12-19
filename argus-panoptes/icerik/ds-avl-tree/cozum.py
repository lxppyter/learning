class Node:
    __slots__ = ("val", "height", "left", "right")

    def __init__(self, val):
        self.val, self.height = val, 1  # yükseklik saklanmazsa denge kontrolü O(n) olurdu
        self.left = self.right = None


def h(n):
    return 0 if n is None else n.height


def balance(n):
    return h(n.left) - h(n.right)


def update(n):
    n.height = 1 + max(h(n.left), h(n.right))


def rotate_right(y):
    """y'nin sol child'ı x yukarı çıkar. Yeni root'u döndürür."""
    x = y.left
    y.left = x.right  # arada kalan subtree
    x.right = y
    update(y)  # önce aşağı inen
    update(x)  # sonra yukarı çıkan
    return x


def rotate_left(x):
    y = x.right
    x.right = y.left
    y.left = x
    update(x)
    update(y)
    return y


def rebalance(n):
    """Dört durumu düzeltir ve subtree'nin yeni root'unu döndürür."""
    update(n)
    if balance(n) > 1:
        if balance(n.left) < 0:
            n.left = rotate_left(n.left)  # Sol-Sağ: önce düzleştir
        return rotate_right(n)
    if balance(n) < -1:
        if balance(n.right) > 0:
            n.right = rotate_right(n.right)  # Sağ-Sol
        return rotate_left(n)
    return n


def insert(n, val):  # O(log n)
    if n is None:
        return Node(val)
    if val < n.val:
        n.left = insert(n.left, val)
    elif val > n.val:
        n.right = insert(n.right, val)
    return rebalance(n)


def remove(n, val):  # O(log n)
    if n is None:
        return None
    if val < n.val:
        n.left = remove(n.left, val)
    elif val > n.val:
        n.right = remove(n.right, val)
    else:
        if n.left is None:
            return n.right
        if n.right is None:
            return n.left
        succ = n.right
        while succ.left is not None:
            succ = succ.left
        n.val = succ.val
        n.right = remove(n.right, succ.val)
    return rebalance(n)


def inorder(n):
    return [] if n is None else inorder(n.left) + [n.val] + inorder(n.right)


def is_balanced(n):
    return n is None or (abs(balance(n)) <= 1 and is_balanced(n.left) and is_balanced(n.right))


if __name__ == "__main__":
    root = None  # dersteki tablo
    for v in [10, 20, 30, 40, 50, 25]:
        root = insert(root, v)
    assert root.val == 30 and root.height == 3
    assert inorder(root) == [10, 20, 25, 30, 40, 50]

    zigzag = None
    for v in [30, 10, 20]:
        zigzag = insert(zigzag, v)
    assert zigzag.val == 20

    big = None
    for i in range(1, 1001):  # sıralı girdi
        big = insert(big, i)
    assert h(big) <= 14  # 1,44 × log2(1000)
    for i in range(1, 1001, 2):
        big = remove(big, i)
        assert is_balanced(big)
    assert len(inorder(big)) == 500
    print("tamam")
