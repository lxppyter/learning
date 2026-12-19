from collections import deque


def bfs(g, start):
    """Ziyaret sırası. O(V + E)"""
    seen, order, queue = {start}, [], deque([start])
    while queue:
        n = queue.popleft()
        order.append(n)
        for nxt in g[n]:
            if nxt not in seen:
                seen.add(nxt)  # eklerken işaretle
                queue.append(nxt)
    return order


def dfs(g, start):
    seen = {}  # dict ekleme sırasını korur

    def visit(n):
        seen[n] = True
        for nxt in g[n]:
            if nxt not in seen:
                visit(nxt)

    visit(start)
    return list(seen)


def shortest_path(g, source, target):
    """Kenar sayısı en az olan yol; yoksa None."""
    parent, queue = {source: None}, deque([source])
    while queue:
        n = queue.popleft()
        if n == target:
            path = []
            while n is not None:
                path.append(n)
                n = parent[n]
            return path[::-1]
        for nxt in g[n]:
            if nxt not in parent:
                parent[nxt] = n
                queue.append(nxt)
    return None


def count_islands(grid):
    """1'ler kara. Yan yana (köşegen hariç) karalar bir adadır. O(satır · sütun)"""
    land = {(r, c) for r, row in enumerate(grid) for c, v in enumerate(row) if v == 1}
    islands = 0
    while land:
        islands += 1  # yeni bir parça
        stack = [land.pop()]
        while stack:
            r, c = stack.pop()
            for cell in ((r - 1, c), (r + 1, c), (r, c - 1), (r, c + 1)):
                if cell in land:
                    land.remove(cell)  # ziyaret edildi
                    stack.append(cell)
    return islands


if __name__ == "__main__":
    g = {"A": "BC", "B": "ADE", "C": "AE", "D": "B", "E": "BCF", "F": "E", "X": ""}
    assert bfs(g, "A") == list("ABCDEF")
    assert dfs(g, "A") == list("ABDECF")
    assert shortest_path(g, "A", "F") == list("ABEF")
    assert shortest_path(g, "A", "A") == ["A"]
    assert shortest_path(g, "A", "X") is None  # ayrı parça

    assert count_islands([
        [1, 1, 0, 0, 0],
        [1, 0, 0, 1, 1],
        [0, 0, 0, 0, 1],
        [0, 1, 0, 0, 0],
    ]) == 3
    assert count_islands([]) == 0
    print("tamam")
