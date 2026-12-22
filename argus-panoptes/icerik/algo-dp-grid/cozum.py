def cheapest_path(grid):
    """En ucuz yolun maliyeti ve adımları ("sağ" / "aşağı"). O(satır · sütun)"""
    inf = float("inf")
    f = [[0] * len(row) for row in grid]  # f[r][c]: (r, c)'ye varmanın en düşük maliyeti
    for r, row in enumerate(grid):
        for c, cost in enumerate(row):
            up = f[r - 1][c] if r > 0 else inf
            left = f[r][c - 1] if c > 0 else inf
            f[r][c] = cost + (0 if r == c == 0 else min(up, left))

    # Köşeden geriye: her adımda ucuz olan komşuya dön.
    r, c = len(grid) - 1, len(grid[0]) - 1
    total, path = f[r][c], []
    while r + c > 0:
        if c == 0 or (r > 0 and f[r - 1][c] <= f[r][c - 1]):
            path.append("aşağı")
            r -= 1
        else:
            path.append("sağ")
            c -= 1
    return total, path[::-1]


def count_paths(blocked):
    """Engellere (1) basmadan kaç yol var? Tek satır bellek: O(sütun)"""
    row = [1] + [0] * (len(blocked[0]) - 1)
    for line in blocked:
        for c, wall in enumerate(line):
            if wall:
                row[c] = 0
            elif c > 0:
                row[c] += row[c - 1]  # üstteki (eski değer) + soldaki
    return row[-1]


if __name__ == "__main__":
    depot = [[1, 3, 1], [1, 5, 1], [4, 2, 1]]
    assert cheapest_path(depot) == (7, ["sağ", "sağ", "aşağı", "aşağı"])
    assert cheapest_path([[5]]) == (5, [])
    assert cheapest_path([[1, 2, 3]]) == (6, ["sağ", "sağ"])

    assert count_paths([[0, 0, 0], [0, 0, 0], [0, 0, 0]]) == 6
    assert count_paths([[0, 0, 0], [0, 1, 0], [0, 0, 0]]) == 2  # ortası kapalı
    assert count_paths([[0, 0, 0], [0, 0, 0]]) == 3
    assert count_paths([[0, 1, 0]]) == 0  # engelden sonrası ulaşılamaz
    assert count_paths([[1]]) == 0  # başlangıç kapalı
    print("tamam")
