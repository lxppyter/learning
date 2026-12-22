# graph[a]: a'dan çıkan oklar


def components(graph):
    """Her node'un grup numarası. Oklar küçük numaralı gruptan büyüğe gider. O(V + E)"""
    n = len(graph)
    finished, seen = [], [False] * n

    def visit(node):
        seen[node] = True
        for nxt in graph[node]:
            if not seen[nxt]:
                visit(nxt)
        finished.append(node)  # işi bitti

    for node in range(n):
        if not seen[node]:
            visit(node)

    reversed_graph = [[] for _ in range(n)]
    for node, nexts in enumerate(graph):
        for nxt in nexts:
            reversed_graph[nxt].append(node)

    group = [-1] * n

    def collect(node, number):
        group[node] = number
        for nxt in reversed_graph[node]:
            if group[nxt] == -1:
                collect(nxt, number)

    count = 0
    for node in reversed(finished):
        if group[node] == -1:
            collect(node, count)
            count += 1
    return group


def starters(graph):
    """Herkese ulaşmak için başlanması gereken en az sayıda node. O(V + E)"""
    group = components(graph)
    covered = {  # başka gruptan ok alanlar
        group[nxt]
        for node, nexts in enumerate(graph)
        for nxt in nexts
        if group[nxt] != group[node]
    }
    out = []
    for node, number in enumerate(group):
        if number not in covered:
            covered.add(number)  # gruptan tek kişi yeter
            out.append(node)
    return out


if __name__ == "__main__":
    branches = [[1], [2], [0, 3], [4], [3], [4, 6], [5]]
    assert components(branches) == [1, 1, 1, 2, 2, 0, 0]
    assert starters(branches) == [0, 5]

    assert components([[1], [2], []]) == [0, 1, 2]  # cycle yok
    assert starters([[1], [2], []]) == [0]
    assert components([[1], [2], [0]]) == [0, 0, 0]  # tek halka
    assert starters([[], [], []]) == [0, 1, 2]  # kimse kimseye iletmiyor
    assert components([]) == []

    # 4 → 5 eklenince iki grup birleşir
    assert starters([[1], [2], [0, 3], [4], [3, 5], [4, 6], [5]]) == [0]
    print("tamam")
