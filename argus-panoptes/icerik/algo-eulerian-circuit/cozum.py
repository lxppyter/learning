def euler_path(n, edges):
    """Yönlü graph'ta her edge'i tam bir kez kullanan yol; yoksa None. O(V + E)"""
    out = [[] for _ in range(n)]
    extra = [0] * n  # çıkış − giriş
    for a, b in edges:
        out[a].append(b)
        extra[a] += 1
        extra[b] -= 1
    if any(abs(d) > 1 for d in extra) or extra.count(1) > 1:
        return None
    if not edges:
        return []

    # Çıkışı fazla olan node, yoksa çıkışı olan herhangi biri
    start = extra.index(1) if 1 in extra else edges[0][0]
    stack, path = [start], []
    while stack:
        if out[stack[-1]]:
            stack.append(out[stack[-1]].pop())  # sokağı kullan
        else:
            path.append(stack.pop())  # sıkıştı: rotaya yaz
    # Eksik kaldıysa graph bağlı değildir
    return path[::-1] if len(path) == len(edges) + 1 else None


if __name__ == "__main__":
    assert euler_path(4, [(0, 1), (1, 2), (2, 0), (0, 3)]) == [0, 1, 2, 0, 3]
    assert euler_path(3, [(0, 1), (1, 2), (2, 0)]) == [0, 1, 2, 0]  # circuit
    assert euler_path(3, [(0, 1), (0, 2)]) is None  # 0'dan iki çıkış, giriş yok
    assert euler_path(4, [(0, 1), (1, 0), (2, 3), (3, 2)]) is None  # ayrık iki halka
    assert euler_path(2, []) == []

    # Uzun bir gezintinin edge'leri: bir yol olduğu kesin
    walk = [(i * i * 31 + i) % 50 for i in range(501)]
    edges = list(zip(walk, walk[1:]))
    path = euler_path(50, edges)
    assert sorted(zip(path, path[1:])) == sorted(edges)  # her edge bir kez
    print("tamam")
