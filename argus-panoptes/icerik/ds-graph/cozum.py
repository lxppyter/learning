def adjacency_list(n, edges, directed):
    """Her node için neighbor listesi. O(V + E) bellek."""
    adj = [[] for _ in range(n)]
    for u, v in edges:
        adj[u].append(v)
        if not directed:
            adj[v].append(u)  # Undirected edge iki kez yazılır
    return adj


def adjacency_matrix(n, edges, directed):
    """V × V tablo. O(V²) bellek, "bağlı mı?" O(1)."""
    m = [[0] * n for _ in range(n)]  # [[0] * n] * n yazma: aynı satırı n kez paylaşır
    for u, v in edges:
        m[u][v] = 1
        if not directed:
            m[v][u] = 1
    return m


def edge_count(adj, directed):
    total = sum(len(lst) for lst in adj)
    return total if directed else total // 2  # degree'lerin toplamı = 2E


def find_judge(n, trust):
    """Kimseye güvenmez (out 0), herkes ona güvenir (in n-1). Kişiler 1..n. O(V + E)."""
    in_deg, out_deg = [0] * (n + 1), [0] * (n + 1)
    for a, b in trust:
        out_deg[a] += 1
        in_deg[b] += 1
    for p in range(1, n + 1):
        if out_deg[p] == 0 and in_deg[p] == n - 1:
            return p
    return -1


if __name__ == "__main__":
    edges = [(0, 1), (0, 2), (1, 2), (2, 3)]
    assert adjacency_list(4, edges, True) == [[1, 2], [2], [3], []]
    assert adjacency_list(4, edges, False) == [[1, 2], [0, 2], [0, 1, 3], [2]]
    assert adjacency_matrix(4, edges, True) == [
        [0, 1, 1, 0],
        [0, 0, 1, 0],
        [0, 0, 0, 1],
        [0, 0, 0, 0],
    ]
    assert edge_count(adjacency_list(4, edges, False), False) == 4
    assert edge_count(adjacency_list(4, edges, True), True) == 4

    assert find_judge(3, [(1, 3), (2, 3)]) == 3
    assert find_judge(3, [(1, 3), (2, 3), (3, 1)]) == -1
    assert find_judge(1, []) == 1
    print("tamam")
