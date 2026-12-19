from bisect import bisect_left


class BNode:
    __slots__ = ("keys", "children")

    def __init__(self):
        self.keys = []
        self.children = []  # yaprakta boş

    @property
    def is_leaf(self):
        return not self.children


class BTree:
    """Minimum derece t: her node'da (kök hariç) t-1 ile 2t-1 arası anahtar.
    Ekleme ve arama var; silme, node birleştirme gerektirdiği için burada yok."""

    def __init__(self, t=2):
        self.t = t
        self.root = BNode()

    def has(self, key):
        """O(log n); okunan node sayısı ağacın yüksekliği kadar."""
        n = self.root
        while True:
            i = bisect_left(n.keys, key)  # node içinde binary search
            if i < len(n.keys) and n.keys[i] == key:
                return True
            if n.is_leaf:
                return False
            n = n.children[i]

    def _split_child(self, parent, i):
        """Dolu olan i'inci çocuğu böler: ortadaki anahtar yukarı çıkar."""
        t, left, right = self.t, parent.children[i], BNode()
        middle = left.keys[t - 1]
        right.keys, left.keys = left.keys[t:], left.keys[: t - 1]
        if not left.is_leaf:
            right.children, left.children = left.children[t:], left.children[:t]
        parent.keys.insert(i, middle)
        parent.children.insert(i + 1, right)

    def insert(self, key):
        if self.has(key):
            return False
        full = 2 * self.t - 1
        if len(self.root.keys) == full:
            new_root = BNode()  # ağaç yalnızca buradan uzar
            new_root.children.append(self.root)
            self.root = new_root
            self._split_child(new_root, 0)
        n = self.root
        while not n.is_leaf:
            i = bisect_left(n.keys, key)
            if len(n.children[i].keys) == full:
                self._split_child(n, i)  # inmeden önce yer aç
                if key > n.keys[i]:
                    i += 1
            n = n.children[i]
        n.keys.insert(bisect_left(n.keys, key), key)
        return True

    def keys(self, n=None):
        """Sıralı gezinme."""
        n = n or self.root
        if n.is_leaf:
            return list(n.keys)
        out = []
        for i, c in enumerate(n.children):
            out += self.keys(c)
            if i < len(n.keys):
                out.append(n.keys[i])
        return out

    def height(self):
        h, n = 1, self.root
        while not n.is_leaf:
            h, n = h + 1, n.children[0]
        return h


def is_valid(n, t, depth, is_root=True):
    """Bütün yapraklar aynı derinlikte mi ve anahtar sayıları kurala uyuyor mu?"""
    if len(n.keys) > 2 * t - 1 or (not is_root and len(n.keys) < t - 1):
        return False
    if n.is_leaf:
        return depth == 1
    return len(n.children) == len(n.keys) + 1 and all(is_valid(c, t, depth - 1, False) for c in n.children)


if __name__ == "__main__":
    b = BTree(2)
    for k in [10, 20, 5, 6, 12, 30, 7, 17]:
        b.insert(k)
    assert b.keys() == [5, 6, 7, 10, 12, 17, 20, 30]
    assert b.has(12) and not b.has(13)
    assert not b.insert(12)  # tekrar yok

    for t in [2, 3, 50]:
        big = BTree(t)
        for i in range(5000):
            big.insert((i * 7919) % 5000)  # karışık sıra
        assert is_valid(big.root, t, big.height())
        assert big.keys() == list(range(5000))

    wide = BTree(50)
    for i in range(5000):
        wide.insert(i)
    assert wide.height() <= 3  # geniş node, alçak ağaç
    print("tamam")
