from collections import deque


class TreeNode:
    def __init__(self, val, left=None, right=None):
        self.val, self.left, self.right = val, left, right


def from_level_order(values):
    """Seviye seviye yazılmış listeden tree kurar: [1, 2, 3, None, 4]."""
    if not values or values[0] is None:
        return None
    root = TreeNode(values[0])
    queue, i = deque([root]), 1
    while i < len(values):
        node = queue.popleft()
        if i < len(values) and values[i] is not None:
            node.left = TreeNode(values[i])
            queue.append(node.left)
        i += 1
        if i < len(values) and values[i] is not None:
            node.right = TreeNode(values[i])
            queue.append(node.right)
        i += 1
    return root


def size(t):
    """O(n): her node bir kez."""
    return 0 if t is None else 1 + size(t.left) + size(t.right)


def height(t):
    """Root'tan en uzak leaf'e kadar node sayısı. Boş tree 0."""
    return 0 if t is None else 1 + max(height(t.left), height(t.right))


def count_leaves(t):
    if t is None:
        return 0
    if t.left is None and t.right is None:
        return 1
    return count_leaves(t.left) + count_leaves(t.right)


def mirror(t):
    """Tree'yi yerinde aynalar: her node'da sol ve sağ yer değiştirir."""
    if t is not None:
        t.left, t.right = mirror(t.right), mirror(t.left)
    return t


def to_level_order(root):
    """Test için: tree'yi tekrar seviye seviye listeye çevirir, sondaki None'ları atar."""
    out, queue = [], deque([root])
    while queue:
        n = queue.popleft()
        out.append(n.val if n else None)
        if n:
            queue.extend([n.left, n.right])
    while out and out[-1] is None:
        out.pop()
    return out


if __name__ == "__main__":
    t = from_level_order([1, 2, 3, 4, 5, None, 6])
    assert size(t) == 6
    assert height(t) == 3
    assert count_leaves(t) == 3
    assert to_level_order(mirror(t)) == [1, 3, 2, 6, None, 5, 4]

    chain = from_level_order([1, None, 2, None, 3])
    assert height(chain) == 3
    assert size(None) == 0 and height(None) == 0
    print("tamam")
