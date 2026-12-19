from collections import deque


class Node:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right


def preorder(n):
    if n:
        yield n.val
        yield from preorder(n.left)
        yield from preorder(n.right)


def inorder(n):
    if n:
        yield from inorder(n.left)
        yield n.val
        yield from inorder(n.right)


def postorder(n):
    if n:
        yield from postorder(n.left)
        yield from postorder(n.right)
        yield n.val


def inorder_iterative(n):
    """Recursion yok: çok derin tree'de de çalışır."""
    out, stack = [], []
    while n or stack:
        while n:
            stack.append(n)  # gidebildiğin kadar sola
            n = n.left
        n = stack.pop()
        out.append(n.val)
        n = n.right
    return out


def level_order(root):
    """Katları ayrı ayrı döndürür."""
    levels, queue = [], deque([root] if root else [])
    while queue:
        level = []
        for _ in range(len(queue)):  # turun başındaki boy: bu kattaki node sayısı
            n = queue.popleft()
            level.append(n.val)
            queue.extend(c for c in (n.left, n.right) if c)
        levels.append(level)
    return levels


if __name__ == "__main__":
    root = Node(4, Node(2, Node(1), Node(3)), Node(6, Node(5), Node(7)))
    assert list(preorder(root)) == [4, 2, 1, 3, 6, 5, 7]
    assert list(inorder(root)) == [1, 2, 3, 4, 5, 6, 7]
    assert list(postorder(root)) == [1, 3, 2, 5, 7, 6, 4]
    assert inorder_iterative(root) == [1, 2, 3, 4, 5, 6, 7]
    assert level_order(root) == [[4], [2, 6], [1, 3, 5, 7]]
    assert level_order(None) == []
    assert inorder_iterative(None) == []

    # 10.000 derinlikte zincir: Python'un recursion sınırı 1.000, döngü etkilenmez.
    chain = None
    for i in range(10_000, 0, -1):
        chain = Node(i, right=chain)
    assert inorder_iterative(chain) == list(range(1, 10_001))
    print("tamam")
