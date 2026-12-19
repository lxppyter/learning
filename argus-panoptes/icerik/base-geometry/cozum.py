# Nokta: (x, y)


def cross(a, b, c):
    """a → b → c: pozitifse sola, negatifse sağa dönüş, 0 ise aynı doğru"""
    return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])


def overlap(a, b, c, d):
    """Aralıklar çakışıyor mu? (uçlar dahil)"""
    return max(min(a, b), min(c, d)) <= min(max(a, b), max(c, d))


def segments_meet(a, b, c, d):
    """ab ve cd parçaları kesişiyor mu? Uçların değmesi de sayılır. O(1)"""

    def side(p, q, r):
        turn = cross(p, q, r)
        return (turn > 0) - (turn < 0)

    c1, d1 = side(a, b, c), side(a, b, d)
    if c1 == 0 and d1 == 0:  # aynı doğru
        return overlap(a[0], b[0], c[0], d[0]) and overlap(a[1], b[1], c[1], d[1])
    return c1 != d1 and side(c, d, a) != side(c, d, b)


def convex_hull(points):
    """Bütün noktaları saran şeklin köşeleri, saat yönünün tersine. O(n log n)"""
    if len(points) < 3:
        return points
    points = sorted(points)

    def edge(items):
        out = []
        for p in items:
            # Sola dönmüyorsa ortadaki nokta içeride kalır
            while len(out) >= 2 and cross(out[-2], out[-1], p) <= 0:
                out.pop()
            out.append(p)
        return out[:-1]  # son nokta öbür kenarın başı

    return edge(points) + edge(points[::-1])


def area(corners):
    """Köşeleri sırayla verilen şeklin alanı. O(n)"""
    pairs = zip(corners, corners[1:] + corners[:1])
    return abs(sum(x1 * y2 - x2 * y1 for (x1, y1), (x2, y2) in pairs)) / 2


if __name__ == "__main__":
    assert cross((0, 0), (4, 0), (2, 3)) == 12  # sola
    assert cross((0, 0), (2, 2), (5, 5)) == 0  # aynı doğru

    assert segments_meet((0, 0), (4, 4), (0, 4), (4, 0))
    assert not segments_meet((0, 0), (1, 1), (0, 4), (4, 0))  # ulaşmıyor
    assert segments_meet((0, 0), (4, 0), (2, 0), (2, 3))  # ucu değiyor
    assert segments_meet((0, 0), (2, 0), (1, 0), (5, 0))  # üst üste
    assert not segments_meet((0, 0), (1, 0), (2, 0), (5, 0))  # aynı doğru, ayrı

    trees = [(0, 0), (4, 0), (4, 3), (0, 3), (2, 1), (1, 2)]
    assert convex_hull(trees) == [(0, 0), (4, 0), (4, 3), (0, 3)]
    assert convex_hull([(1, 1), (0, 0), (2, 2)]) == [(0, 0), (2, 2)]  # hepsi bir doğruda
    assert area(convex_hull(trees)) == 12
    assert area([(0, 0), (0, 1), (1, 0)]) == 0.5  # yön fark etmez
    print("tamam")
