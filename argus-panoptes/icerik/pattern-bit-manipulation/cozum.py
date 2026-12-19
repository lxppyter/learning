from enum import IntFlag
from functools import reduce
from operator import xor


class Perm(IntFlag):
    """İzin bayrakları: her özelliğe bir bit."""

    READ = 1 << 0
    WRITE = 1 << 1
    EXEC = 1 << 2


def single_number(a):
    """Çiftler birbirini yok eder, tek geçen kalır. O(n) süre, O(1) alan"""
    return reduce(xor, a, 0)


def missing_number(a):
    """0..n arasından eksik olan: index'leri ve değerleri birlikte XOR'la."""
    return single_number(a) ^ single_number(range(len(a) + 1))


def two_singles(a):
    """Tek kez geçen iki sayı."""
    both = single_number(a)  # x ^ y
    bit = both & -both  # x ile y'nin farklı olduğu bir bit
    x = single_number(v for v in a if v & bit)
    return x, both ^ x


def count_ones(x):
    """1 olan bitlerin sayısı: her adımda en sağdaki 1'i sil. Hazırı: x.bit_count()
    Python'da sayıların bit sınırı yoktur; negatif sayı verilirse döngü bitmezdi."""
    if x < 0:
        raise ValueError("negatif sayı")
    n = 0
    while x:
        x &= x - 1
        n += 1
    return n


def is_power_of_two(x):
    return x > 0 and x & (x - 1) == 0  # Python'da & önce gelir


def subsets(items):
    """Alt kümeler: 0'dan 2ⁿ - 1'e her sayı bir küme. O(n · 2ⁿ)"""
    return [[x for i, x in enumerate(items) if mask >> i & 1] for mask in range(1 << len(items))]


if __name__ == "__main__":
    perm = Perm.READ | Perm.WRITE
    assert perm == 0b011
    assert Perm.READ in perm and Perm.EXEC not in perm
    assert (Perm.READ | Perm.EXEC) not in perm  # ikisi birden yok
    perm &= ~Perm.WRITE
    assert perm == Perm.READ
    assert perm ^ Perm.EXEC == Perm.READ | Perm.EXEC

    assert single_number([4, 1, 2, 1, 2]) == 4
    assert missing_number([3, 0, 1]) == 2
    assert sorted(two_singles([1, 2, 1, 3, 2, 5])) == [3, 5]

    assert 40 & 39 == 32
    assert 40 & -40 == 8
    assert all(count_ones(x) == x.bit_count() for x in range(1000))
    assert [is_power_of_two(x) for x in (1, 2, 3, 64, 0, -8)] == [True, True, False, True, False, False]

    assert subsets("AB") == [[], ["A"], ["B"], ["A", "B"]]
    assert subsets("ABC")[5] == ["A", "C"]  # 101
    print("tamam")
