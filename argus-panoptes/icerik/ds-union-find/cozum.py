class UnionFind:
    """Path compression + union by size: işlem başına pratikte sabit süre."""

    def __init__(self, n):
        self.parent = list(range(n))  # herkes kendi root'u
        self.size = [1] * n
        self.count = n  # grup sayısı

    def find(self, x):
        """Root'u bulur; yoldaki her elemanı doğrudan root'a bağlar. Döngüyle yazıldı."""
        root = x
        while self.parent[root] != root:
            root = self.parent[root]
        while self.parent[x] != root:
            self.parent[x], x = root, self.parent[x]
        return root

    def union(self, a, b):
        """Zaten aynı gruptaysa False döner (undirected graph'ta cycle sinyali)."""
        ra, rb = self.find(a), self.find(b)
        if ra == rb:
            return False
        if self.size[ra] < self.size[rb]:
            ra, rb = rb, ra  # küçük tree büyüğün altına
        self.parent[rb] = ra
        self.size[ra] += self.size[rb]
        self.count -= 1
        return True

    def connected(self, a, b):
        return self.find(a) == self.find(b)


def redundant_connection(edges):
    """Tree'ye eklenince cycle kapatan ilk edge (node'lar 1..n)."""
    uf = UnionFind(len(edges) + 1)
    for u, v in edges:
        if not uf.union(u, v):
            return [u, v]
    return None


if __name__ == "__main__":
    uf = UnionFind(6)  # dersteki tablo
    uf.union(0, 1)
    uf.union(2, 3)
    uf.union(1, 3)
    assert uf.count == 3
    assert uf.connected(0, 2)
    assert not uf.union(0, 3)  # zaten bağlı
    assert uf.count == 3
    assert not uf.connected(4, 5)

    five = UnionFind(5)
    for a, b in [(0, 1), (1, 2), (3, 4), (2, 4)]:
        five.union(a, b)
    assert five.count == 1

    assert redundant_connection([[1, 2], [1, 3], [2, 3]]) == [2, 3]
    assert redundant_connection([[1, 2], [2, 3], [3, 4], [1, 4], [1, 5]]) == [1, 4]

    big = UnionFind(200_000)  # uzun zincir: recursive olmayan find taşmaz
    for i in range(1, 200_000):
        big.union(i - 1, i)
    assert big.count == 1
    print("tamam")
