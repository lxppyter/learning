def size(folder):
    """Klasör = (kendi dosyaları, alt klasörler). Boyut = kendisi + alt klasörleri. O(klasör sayısı)"""
    own, children = folder
    return own + sum(size(child) for child in children)  # alt klasör yoksa toplam 0: base case


def size_with_stack(root):
    """Aynı iş, recursion olmadan: bekleyen klasörleri kendi stack'imizde tutarız."""
    total, waiting = 0, [root]
    while waiting:
        own, children = waiting.pop()
        total += own
        waiting.extend(children)
    return total


def power(base, exp):
    """base üzeri exp (exp ≥ 0). Üs her çağrıda yarıya iner: O(log exp)"""
    if exp == 0:
        return 1  # base case
    half = power(base, exp // 2)  # bir kez hesapla, iki kez kullan
    return half * half if exp % 2 == 0 else half * half * base


if __name__ == "__main__":
    photos = (3, [(5, [(8, [])]), (2, [])])
    assert size(photos) == 18
    assert size_with_stack(photos) == 18
    assert size((0, [])) == 0

    # 100.000 kat iç içe klasör: size() burada RecursionError verirdi.
    deep = []
    for _ in range(100_000):
        deep = [(1, deep)]
    assert size_with_stack(deep[0]) == 100_000
    while deep:  # iç içe yapıyı kat kat boşalt
        deep = deep.pop()[1]

    assert power(2, 10) == 1024
    assert power(2, 13) == 8192
    assert power(7, 0) == 1
    print("tamam")
