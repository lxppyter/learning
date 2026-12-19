def fewest_coins(coins, amount):
    """En az sayıda jetonun kendisi; ödenemiyorsa None. O(tutar · jeton türü)"""
    f = [0] + [float("inf")] * amount  # sonsuz: ulaşılamaz
    last = [0] * (amount + 1)  # son verilen jeton
    for x in range(1, amount + 1):
        for c in coins:
            if c <= x and f[x - c] + 1 < f[x]:
                f[x] = f[x - c] + 1
                last[x] = c
    if f[amount] == float("inf"):
        return None

    used, x = [], amount
    while x > 0:
        used.append(last[x])
        x -= last[x]
    return used


def count_combinations(coins, amount):
    """Sıra önemsiz: 1+1+4 ile 4+1+1 aynı. Jetonlar dış döngüde."""
    ways = [1] + [0] * amount  # ways[0] = 1: hiç jeton vermemek
    for c in coins:
        for x in range(c, amount + 1):
            ways[x] += ways[x - c]
    return ways[amount]


def count_sequences(coins, amount):
    """Sıra önemli: 1+1+4 ile 4+1+1 farklı. Tutarlar dış döngüde."""
    ways = [1] + [0] * amount
    for x in range(1, amount + 1):
        ways[x] = sum(ways[x - c] for c in coins if c <= x)
    return ways[amount]


if __name__ == "__main__":
    assert fewest_coins([1, 3, 4], 6) == [3, 3]  # en büyükten başlasaydık 3 jeton
    assert fewest_coins([1, 3, 4], 0) == []
    assert fewest_coins([5, 10], 12) is None

    assert count_combinations([1, 3, 4], 6) == 4
    assert count_combinations([1, 2, 5], 5) == 4
    assert count_combinations([5, 10], 12) == 0
    assert count_sequences([1, 3, 4], 6) == 9
    print("tamam")
