from bisect import bisect_left


def lis_length_slow(nums):
    """Düz dynamic programming: f[i] = i'inci elemanda biten en uzun seri. O(n²)"""
    f = []
    for i, x in enumerate(nums):
        f.append(1 + max((f[j] for j in range(i) if nums[j] < x), default=0))
    return max(f, default=0)


def lis(nums):
    """En uzun artan serinin kendisi. O(n log n)"""
    tails = []  # tails[k]: k + 1 uzunlukta bir serinin en küçük bitişi
    ends = []  # ends[k]: o bitişin index'i
    prev = []  # prev[i]: seride i'den önceki index
    for i, x in enumerate(nums):
        k = bisect_left(tails, x)  # x'ten küçük olmayan ilk bitiş
        prev.append(ends[k - 1] if k > 0 else -1)
        tails[k : k + 1] = [x]  # sona ekler ya da daha küçük bitişle değiştirir
        ends[k : k + 1] = [i]

    out, i = [], ends[-1] if ends else -1
    while i >= 0:
        out.append(nums[i])
        i = prev[i]
    return out[::-1]


def nested_envelopes(envelopes):
    """En fazla kaç zarf iç içe konur? Zarf: (en, boy). O(n log n)"""
    # Enler eşitse büyük boy önce: aynı enden iki zarf seride yan yana gelemez.
    ordered = sorted(envelopes, key=lambda e: (e[0], -e[1]))
    return len(lis([height for _, height in ordered]))


if __name__ == "__main__":
    runs = [3, 1, 4, 2, 5, 9, 6]
    assert lis(runs) == [1, 2, 5, 6]
    assert lis_length_slow(runs) == 4
    assert lis([2, 3, 1]) == [2, 3]  # tails'in içi 1, 3 olurdu
    assert lis([5, 4, 3, 2, 1]) == [1]
    assert lis([7, 7, 7]) == [7]  # eşitlik artış değildir
    assert lis([]) == []

    wave = [i * 7919 % 2003 for i in range(2000)]
    assert len(lis(wave)) == lis_length_slow(wave)  # iki yöntem aynı

    assert nested_envelopes([(5, 4), (6, 4), (6, 7), (2, 3)]) == 3
    print("tamam")
