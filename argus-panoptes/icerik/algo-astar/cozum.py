import heapq
from itertools import count


def manhattan(a, b):
    return abs(a[0] - b[0]) + abs(a[1] - b[1])


def a_star(grid, start, goal, h):
    """'#' duvar. Dört yönlü ızgarada en kısa yol ve işlenen hücre sayısı; yol yoksa (None, sayı)."""
    g, prev, done, tie = {start: 0}, {}, set(), count()
    # Sıralama: en küçük f; eşitse hedefe yakın olan (küçük h).
    heap = [(h(start, goal), h(start, goal), next(tie), start)]
    while heap:
        cur = heapq.heappop(heap)[-1]
        if cur in done:
            continue  # bayat kayıt
        done.add(cur)
        if cur == goal:  # hedef heap'ten çıktığında dur
            path = [cur]
            while path[-1] in prev:
                path.append(prev[path[-1]])
            return path[::-1], len(done)
        r, c = cur
        for nxt in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)):
            nr, nc = nxt
            if not (0 <= nr < len(grid) and 0 <= nc < len(grid[0])) or grid[nr][nc] == "#":
                continue
            cost = g[cur] + 1
            if cost < g.get(nxt, float("inf")):
                g[nxt] = cost
                prev[nxt] = cur
                left = h(nxt, goal)
                heapq.heappush(heap, (cost + left, left, next(tie), nxt))
    return None, len(done)


if __name__ == "__main__":
    path, visited = a_star(["S..", "##.", "..H"], (0, 0), (2, 2), manhattan)
    assert path == [(0, 0), (0, 1), (0, 2), (1, 2), (2, 2)]
    assert visited == 5  # dersteki tablo

    assert a_star(["S#H"], (0, 0), (0, 2), manhattan)[0] is None
    assert a_star(["S"], (0, 0), (0, 0), manhattan)[0] == [(0, 0)]

    # Açık alanda: h = 0 (Dijkstra) ile aynı uzunluk, çok daha az hücre.
    field = ["." * 21] * 21
    fast, fast_visited = a_star(field, (10, 10), (10, 20), manhattan)
    slow, slow_visited = a_star(field, (10, 10), (10, 20), lambda a, b: 0)
    assert len(fast) == len(slow) == 11
    assert fast_visited == 11
    assert slow_visited > 100
    print("tamam")
