from math import inf


def assign(cost):
    """cost[kişi][iş]. Herkese bir iş: en düşük toplam. O(2ⁿ · n)"""
    n = len(cost)
    f = [inf] * (1 << n)  # f[mask]: bu işler dağıtıldı
    f[0] = 0
    for mask in range(1 << n):
        person = mask.bit_count()
        for job in range(n):
            if mask >> job & 1:
                continue  # iş alınmış
            after = mask | 1 << job
            f[after] = min(f[after], f[mask] + cost[person][job])
    return f[-1]


def shortest_tour(dist):
    """0'dan çıkıp her yere bir kez uğrayan ve dönen en kısa tur. O(2ⁿ · n²)"""
    n = len(dist)
    f = [[inf] * n for _ in range(1 << n)]  # f[mask][last]: mask gezildi, şu an last'tayız
    f[1][0] = 0
    for mask in range(1, 1 << n):
        for last in range(n):
            if f[mask][last] == inf:
                continue  # ulaşılamayan durum
            for to in range(n):
                if mask >> to & 1:
                    continue
                after = mask | 1 << to
                f[after][to] = min(f[after][to], f[mask][last] + dist[last][to])
    return min(f[-1][last] + dist[last][0] for last in range(n))


if __name__ == "__main__":
    assert assign([[4, 1, 3], [2, 0, 5], [3, 2, 2]]) == 5
    assert assign([[7]]) == 7

    assert shortest_tour([[0, 3, 8, 4], [3, 0, 5, 7], [8, 5, 0, 6], [4, 7, 6, 0]]) == 18  # 0 → 1 → 2 → 3 → 0
    assert shortest_tour([[0, 1, 9], [9, 0, 1], [1, 9, 0]]) == 3  # tek yönlü ucuz yollar
    assert shortest_tour([[0]]) == 0

    # 15 kişi: herkesin en iyi işi farklı, cevap 0 olmalı.
    many = [[abs(i - j * 4 % 15) for j in range(15)] for i in range(15)]
    assert assign(many) == 0
    print("tamam")
