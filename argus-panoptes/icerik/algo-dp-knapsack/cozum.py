def pack(items, capacity):
    """En değerli seçimin eşyaları; eşya = (ad, ağırlık, değer). O(n · kapasite)"""
    # f[i][w]: ilk i eşyayla, w kapasitede en yüksek değer
    f = [[0] * (capacity + 1)]
    for _, weight, value in items:
        prev = f[-1]
        f.append([max(skip, value + prev[w - weight]) if weight <= w else skip for w, skip in enumerate(prev)])

    # Geriye: değer üst satırdan farklıysa eşya alınmıştır.
    chosen, w = [], capacity
    for i in range(len(items), 0, -1):
        if f[i][w] != f[i - 1][w]:
            name, weight, _ = items[i - 1]
            chosen.append(name)
            w -= weight
    return chosen[::-1]


def best_value(items, capacity):
    """Yalnızca en yüksek değer: tek satır, O(kapasite) alan"""
    f = [0] * (capacity + 1)
    for _, weight, value in items:
        # Büyükten küçüğe: f[w - weight] hâlâ bu eşyasız hâli.
        for w in range(capacity, weight - 1, -1):
            f[w] = max(f[w], value + f[w - weight])
    return f[capacity]


def can_split(nums):
    """Sayılar toplamları eşit iki gruba ayrılabilir mi?"""
    half, odd = divmod(sum(nums), 2)
    if odd:
        return False
    reach = [True] + [False] * half  # hangi toplamlar kurulabilir?
    for x in nums:
        for s in range(half, x - 1, -1):
            reach[s] = reach[s] or reach[s - x]
    return reach[half]


if __name__ == "__main__":
    bag = [("çadır", 4, 7), ("tulum", 3, 5), ("ocak", 3, 5), ("lamba", 1, 1)]
    assert pack(bag, 6) == ["tulum", "ocak"]
    assert pack(bag, 0) == []
    assert best_value(bag, 6) == 10  # kilosu en değerli olandan başlasaydık 8
    assert best_value(bag, 7) == 12
    assert best_value([bag[1]], 6) == 5  # aynı tulum iki kez alınmaz

    assert can_split([1, 5, 11, 5])  # 11 ve 1 + 5 + 5
    assert not can_split([1, 2, 5])
    print("tamam")
