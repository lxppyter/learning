import heapq


def prim(n, edges):
    """n node'lu undirected graph. (MST edge'leri, toplam); graph bağlı değilse None. O(E log V)"""
    adj = [[] for _ in range(n)]
    for a, b, cost in edges:
        adj[a].append((cost, a, b))
        adj[b].append((cost, b, a))
    in_tree, heap, tree, total = {0}, adj[0][:], [], 0
    heapq.heapify(heap)
    while len(tree) < n - 1:
        if not heap:
            return None  # edge bitti ama herkes bağlanmadı
        cost, a, b = heapq.heappop(heap)
        if b in in_tree:
            continue  # iki ucu da tree'de: cycle olurdu
        in_tree.add(b)
        tree.append((a, b, cost))
        total += cost
        for e in adj[b]:
            if e[2] not in in_tree:
                heapq.heappush(heap, e)  # dışarı çıkan edge'ler
    return tree, total


if __name__ == "__main__":
    # A=0 B=1 C=2 D=3
    edges = [(0, 1, 1), (0, 2, 4), (1, 2, 2), (1, 3, 6), (2, 3, 3)]
    assert prim(4, edges) == ([(0, 1, 1), (1, 2, 2), (2, 3, 3)], 6)  # dersteki tablo
    assert prim(5, edges) is None  # 4 numaralı node'a hat yok
    assert prim(1, []) == ([], 0)

    plus_ten = [(a, b, c + 10) for a, b, c in edges]
    assert prim(4, plus_ten)[1] == 6 + 3 * 10  # aynı tree
    print("tamam")
