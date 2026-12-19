import heapq
import math


def dijkstra(g, start):
    """Başlangıçtan ulaşılabilen her node için uzaklık ve önceki node. O((V + E) log V)"""
    dist, prev, heap = {start: 0}, {}, [(0, start)]
    while heap:
        d, n = heapq.heappop(heap)
        if d > dist[n]:
            continue  # bayat kayıt: daha iyisi bulunmuş
        for nxt, cost in g[n].items():
            nd = d + cost
            if nd < dist.get(nxt, math.inf):
                dist[nxt] = nd
                prev[nxt] = n
                heapq.heappush(heap, (nd, nxt))
    return dist, prev


def path(g, source, target):
    dist, prev = dijkstra(g, source)
    if target not in dist:
        return None
    out = [target]
    while out[-1] != source:
        out.append(prev[out[-1]])
    return out[::-1]


if __name__ == "__main__":
    g = {
        "A": {"B": 4, "C": 1},
        "B": {"A": 4, "C": 2, "D": 5},
        "C": {"A": 1, "B": 2, "E": 8},
        "D": {"B": 5, "E": 3},
        "E": {"C": 8, "D": 3},
        "X": {},
    }
    assert dijkstra(g, "A")[0] == {"A": 0, "B": 3, "C": 1, "D": 8, "E": 9}
    assert path(g, "A", "D") == ["A", "C", "B", "D"]
    assert path(g, "A", "A") == ["A"]
    assert path(g, "A", "X") is None  # ulaşılamaz

    g["B"]["D"] = g["D"]["B"] = 1
    assert dijkstra(g, "A")[0]["E"] == 7
    print("tamam")
