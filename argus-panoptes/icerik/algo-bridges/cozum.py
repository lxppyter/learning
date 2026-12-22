def weak_points(n, edges):
    """Kopunca ağı bölen edge'lerin index'leri ve node'lar. O(V + E)"""
    graph = [[] for _ in range(n)]
    for edge, (a, b) in enumerate(edges):
        graph[a].append((b, edge))
        graph[b].append((a, edge))

    seen = [-1] * n  # kaçıncı sırada varıldı
    low = [0] * n  # ulaşılabilen en erken sıra
    bridges, cut = [], set()
    time = 0

    def visit(node, came_by):
        nonlocal time
        seen[node] = low[node] = time
        time += 1
        children = 0
        for nxt, edge in graph[node]:
            if edge == came_by:  # geldiğin edge yedek yol değildir
                continue
            if seen[nxt] != -1:
                low[node] = min(low[node], seen[nxt])  # cycle
                continue
            visit(nxt, edge)
            children += 1
            low[node] = min(low[node], low[nxt])
            if low[nxt] > seen[node]:
                bridges.append(edge)
            if came_by != -1 and low[nxt] >= seen[node]:
                cut.add(node)
        if came_by == -1 and children > 1:  # root
            cut.add(node)

    for node in range(n):
        if seen[node] == -1:
            visit(node, -1)
    return sorted(bridges), sorted(cut)


if __name__ == "__main__":
    office = [(0, 1), (1, 2), (2, 0), (1, 3), (3, 4), (4, 5), (5, 3)]
    assert weak_points(6, office) == ([3], [1, 3])
    assert weak_points(6, office + [(2, 4)]) == ([], [])  # yedek

    assert weak_points(3, [(0, 1), (1, 2)]) == ([0, 1], [1])  # zincir
    assert weak_points(3, [(1, 0), (0, 2)]) == ([0, 1], [0])  # root
    assert weak_points(2, [(0, 1), (0, 1)]) == ([], [])  # çift kablo
    assert weak_points(4, [(0, 1), (2, 3)]) == ([0, 1], [])  # iki parça
    print("tamam")
