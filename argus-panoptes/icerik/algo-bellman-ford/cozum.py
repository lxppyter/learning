import math


def bellman_ford(n, edges, start):
    """Her node'a uzaklık (ulaşılamıyorsa inf); negative cycle varsa None. O(V · E)"""
    dist = [math.inf] * n
    dist[start] = 0
    for _ in range(n):
        changed = False
        for a, b, cost in edges:
            if dist[a] + cost < dist[b]:  # inf + cost yine inf: ulaşılamayan node zararsız
                dist[b] = dist[a] + cost
                changed = True
        if not changed:
            return dist  # iyileşme bitti
    return None  # n'inci turda hâlâ iyileşiyor: negative cycle


def cheapest_flight(n, edges, source, target, k):
    """En fazla k aktarmayla en ucuz uçuş; yoksa -1."""
    dist = [math.inf] * n
    dist[source] = 0
    for _ in range(k + 1):
        nxt = dist[:]  # önceki turun kopyası: tur başına en fazla bir edge
        for a, b, cost in edges:
            nxt[b] = min(nxt[b], dist[a] + cost)
        dist = nxt
    return -1 if dist[target] == math.inf else dist[target]


def has_arbitrage(rates):
    """rates[a][b] = 1 birim a kaç b eder. Çarpımı 1'i geçen bir cycle var mı?"""
    n, eps = len(rates), 1e-9  # eps: kayan nokta gürültüsünü kâr sanma
    edges = [(a, b, -math.log(rates[a][b]) + eps) for a in range(n) for b in range(n) if a != b]
    edges += [(n, b, 0) for b in range(n)]  # hepsine ulaşan yapay başlangıç
    return bellman_ford(n + 1, edges, n) is None


if __name__ == "__main__":
    # A=0 B=1 C=2 D=3 E=4 (E'ye yol yok)
    edges = [(2, 3, 2), (1, 2, -3), (0, 2, 2), (0, 1, 4)]
    assert bellman_ford(5, edges, 0) == [0, 4, 1, 3, math.inf]
    assert bellman_ford(5, edges + [(3, 1, -1)], 0) is None  # Negative cycle

    flights = [(0, 1, 100), (1, 2, 100), (0, 2, 500)]
    assert cheapest_flight(3, flights, 0, 2, 0) == 500  # aktarmasız
    assert cheapest_flight(3, flights, 0, 2, 1) == 200
    assert cheapest_flight(3, flights, 2, 0, 5) == -1

    assert not has_arbitrage([[1, 0.5], [2, 1]])  # 0,5 · 2 = 1: kâr yok
    assert has_arbitrage([[1, 0.5, 0.2], [1.9, 1, 0.45], [4.9, 2.2, 1]])  # 0,5 · 0,45 · 4,9 > 1
    print("tamam")
