def place(a):
    """1..n arasındaki değerleri v - 1 index'ine yerleştirir; diğerlerine dokunmaz. O(n)"""
    i = 0
    while i < len(a):
        v = a[i]
        # Gideceği yerde aynı değer varsa dur: tekrarlarda sonsuz döngüyü önler.
        if 1 <= v <= len(a) and a[v - 1] != v:
            a[i], a[v - 1] = a[v - 1], v  # hedef index v'den: a[i] değişse de bozulmaz
        else:
            i += 1  # yalnızca bu index'in işi bitince ilerle


def missing_and_extra(items):
    """1..n değerli array'de hiç geçmeyen sayılar ve yerinde olmayan tekrarlar."""
    a = list(items)
    place(a)
    wrong = [(i, v) for i, v in enumerate(a, start=1) if v != i]
    return [i for i, _ in wrong], [v for _, v in wrong]


def first_missing_positive(items):
    """Array'de olmayan en küçük pozitif sayı. O(n) süre, yerleştirme O(1) ek alan"""
    a = list(items)
    place(a)
    return next((i for i, v in enumerate(a, start=1) if v != i), len(a) + 1)


if __name__ == "__main__":
    a = [3, 1, 5, 4, 2]
    place(a)
    assert a == [1, 2, 3, 4, 5]

    missing, extra = missing_and_extra([4, 3, 2, 7, 8, 2, 3, 1])
    assert missing == [5, 6]
    assert sorted(extra) == [2, 3]
    assert missing_and_extra([2, 3, 1, 8, 2, 3, 5, 1])[0] == [4, 6, 7]

    assert first_missing_positive([3, 4, -1, 1]) == 2
    assert first_missing_positive([7, 8, 9]) == 1
    assert first_missing_positive([1, 2, 3]) == 4
    assert first_missing_positive([1, 1]) == 2  # tekrar sonsuz döngüye sokmaz
    assert first_missing_positive([]) == 1
    print("tamam")
