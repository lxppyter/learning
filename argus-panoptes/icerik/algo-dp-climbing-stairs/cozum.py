from functools import cache


@cache  # her cevabı bir kez hesaplar, saklar
def climb_memo(n):
    """Yukarıdan aşağı. O(n) süre, O(n) alan"""
    return 1 if n <= 1 else climb_memo(n - 1) + climb_memo(n - 2)


def climb(n):
    """Aşağıdan yukarı: yalnızca son iki değer. O(n) süre, O(1) alan"""
    prev, cur = 1, 1  # f(0), f(1)
    for _ in range(2, n + 1):
        prev, cur = cur, prev + cur
    return cur


def min_coins(coins, amount):
    """amount'u ödemek için en az para sayısı; ödenemiyorsa -1. O(amount · para türü)"""
    f = [0] + [float("inf")] * amount  # ulaşılamaz tutarlar sonsuz
    for x in range(1, amount + 1):
        for c in coins:
            if c <= x:
                f[x] = min(f[x], f[x - c] + 1)
    return -1 if f[amount] == float("inf") else f[amount]


if __name__ == "__main__":
    assert [climb(n) for n in range(1, 6)] == [1, 2, 3, 5, 8]
    assert all(climb_memo(n) == climb(n) for n in range(41))
    assert climb(50) == 20_365_011_074

    assert min_coins([1, 5, 6], 10) == 2  # açgözlü yöntem 5 derdi
    assert min_coins([1, 5, 6], 0) == 0
    assert min_coins([5], 3) == -1
    assert min_coins([2, 5], 11) == 4  # 5 + 2 + 2 + 2
    print("tamam")
