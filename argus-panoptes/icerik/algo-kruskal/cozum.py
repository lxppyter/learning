class UnionFind:
    def __init__(self, n):
        self.parent = list(range(n))
        self.size = [1] * n
        self.groups = n

    def find(self, x):
        while self.parent[x] != x:
            self.parent[x] = self.parent[self.parent[x]]
            x = self.parent[x]
        return x

    def union(self, a, b):
        """Ayrı grupları birleştirir; zaten aynı gruptaysa False."""
        a, b = self.find(a), self.find(b)
        if a == b:
            return False
        if self.size[a] < self.size[b]:
            a, b = b, a
        self.parent[b] = a
        self.size[a] += self.size[b]
        self.groups -= 1
        return True


def by_cost(edges):
    return sorted(edges, key=lambda e: e[2])  # sorted kopya döndürür


def kruskal(n, edges):
    """(MST edge'leri, toplam); graph bağlı değilse None. O(E log E)"""
    uf, tree = UnionFind(n), []
    for a, b, cost in by_cost(edges):
        if len(tree) == n - 1:
            break  # tree tamam
        if uf.union(a, b):  # aynı gruptaysa cycle olurdu, atla
            tree.append((a, b, cost))
    return (tree, sum(e[2] for e in tree)) if len(tree) == n - 1 else None


def cluster(n, edges, k):
    """Noktaları k gruba ayırır: k grup kalınca birleştirmeyi bırak."""
    uf = UnionFind(n)
    for a, b, _ in by_cost(edges):
        if uf.groups <= k:
            break
        uf.union(a, b)
    groups = {}
    for i in range(n):
        groups.setdefault(uf.find(i), []).append(i)
    return list(groups.values())


if __name__ == "__main__":
    # A=0 B=1 C=2 D=3
    edges = [(0, 2, 4), (1, 3, 6), (0, 1, 1), (2, 3, 3), (1, 2, 2)]
    assert kruskal(4, edges) == ([(0, 1, 1), (1, 2, 2), (2, 3, 3)], 6)
    assert edges[0] == (0, 2, 4)  # girdi bozulmadı
    assert kruskal(5, edges) is None  # bağlı değil
    assert kruskal(5, [(0, 1, 1), (2, 3, 1), (0, 2, 5), (1, 3, 2), (3, 4, 7)])[1] == 11

    points = [1, 2, 3, 50, 51, 200]  # doğru üzerindeki noktalar
    n = len(points)
    pairs = [(i, j, points[j] - points[i]) for i in range(n) for j in range(i + 1, n)]
    assert cluster(n, pairs, 3) == [[0, 1, 2], [3, 4], [5]]
    print("tamam")
