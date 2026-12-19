class Node:
    def __init__(self, value):
        self.value, self.left, self.right = value, None, None


def insert(node, value):
    if node is None:
        return Node(value)
    if value < node.value:
        node.left = insert(node.left, value)
    elif value > node.value:
        node.right = insert(node.right, value)
    return node


def tree(*values):
    root = None
    for value in values:
        root = insert(root, value)
    return root


class TreeIterator:
    """Binary search tree'yi küçükten büyüğe, istendikçe verir.
    next ortalama O(1), bellek O(yükseklik)"""

    def __init__(self, root):
        self.stack = []  # sırasını bekleyenler, en küçüğü tepede
        self._push_left(root)

    def _push_left(self, node):
        while node:
            self.stack.append(node)
            node = node.left

    def __iter__(self):
        return self  # for döngüsünde kullanılabilsin

    def __next__(self):
        if not self.stack:
            raise StopIteration
        node = self.stack.pop()
        self._push_left(node.right)
        return node.value


def first_common(a, b):
    """İki tree'de birden bulunan en küçük değer; yoksa None. Bulunca durur."""
    first, second = TreeIterator(a), TreeIterator(b)
    x, y = next(first, None), next(second, None)
    while x is not None and y is not None:
        if x == y:
            return x
        if x < y:
            x = next(first, None)  # küçük olan ilerler
        else:
            y = next(second, None)
    return None


if __name__ == "__main__":
    shop = tree(5, 2, 8, 1, 3, 9)
    assert list(TreeIterator(shop)) == [1, 2, 3, 5, 8, 9]
    assert list(TreeIterator(None)) == []

    it = TreeIterator(shop)
    assert next(it) == 1  # istediğin yerde durabilirsin
    assert next(it) == 2

    assert first_common(shop, tree(7, 4, 8, 10)) == 8
    assert first_common(shop, tree(4, 6)) is None
    assert first_common(shop, None) is None
    print("tamam")
