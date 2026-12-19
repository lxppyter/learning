from itertools import chain, repeat


def build_lps(p):
    """lps[i]: p[0..i] parçasının hem başı hem sonu olan en uzun kısmı (kendisi hariç). O(m)"""
    lps, k = [0] * len(p), 0  # k: şu ana kadar uyuşan uzunluk
    for i in range(1, len(p)):
        while k > 0 and p[i] != p[k]:
            k = lps[k - 1]  # geri çekil
        if p[i] == p[k]:
            k += 1
        lps[i] = k
    return lps


def search(text, p):
    """p'nin text içinde başladığı bütün konumlar (örtüşenler dahil). O(n + m)"""
    if not p:
        return []
    lps, found, k = build_lps(p), [], 0
    for i, ch in enumerate(text):  # metin tek yönde okunur, geri dönülmez
        while k > 0 and ch != p[k]:
            k = lps[k - 1]
        if ch == p[k]:
            k += 1
        if k == len(p):
            found.append(i - k + 1)
            k = lps[k - 1]  # örtüşen eşleşmeler için devam
    return found


def repeated_unit(s):
    """s, küçük bir parçanın tekrarı mı? Öyleyse o parça, değilse None."""
    last = build_lps(s)[-1] if s else 0
    unit = len(s) - last
    return s[:unit] if last > 0 and len(s) % unit == 0 else None


if __name__ == "__main__":
    assert build_lps("ABABC") == [0, 0, 1, 2, 0]  # dersteki tablo
    assert build_lps("AABAA") == [0, 1, 0, 1, 2]

    assert search("ABABABC", "ABABC") == [2]
    assert search("AAAA", "AA") == [0, 1, 2]
    assert search("merhaba", "xyz") == []
    assert search("kısa", "çok uzun kelime") == []

    # Akış: harfler tek tek geliyor, saklanmıyor.
    stream = chain(repeat("A", 100_000), ["B"])
    assert search(stream, "A" * 50 + "B") == [99_950]

    assert repeated_unit("ABABAB") == "AB"
    assert repeated_unit("ABABA") is None
    print("tamam")
