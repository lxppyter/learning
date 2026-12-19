BASE = 911_383
MOD = 67_108_859  # asal


def hashes(text, m):
    """Uzunluğu m olan her parçanın hash'i. O(n)"""
    if m > len(text):
        return []
    value = 0
    for ch in text[:m]:
        value = (value * BASE + ord(ch)) % MOD
    power = pow(BASE, m, MOD)
    out = [value]
    for i in range(m, len(text)):
        value = (value * BASE + ord(text[i]) - ord(text[i - m]) * power) % MOD
        out.append(value)
    return out


def find(text, word):
    """word'ün metindeki ilk yeri, yoksa -1. Ortalama O(n + m)"""
    m = len(word)
    target = hashes(word, m)[0]
    for i, h in enumerate(hashes(text, m)):
        if h == target and text.startswith(word, i):  # hash tutarsa harflere de bak
            return i
    return -1


def shared_piece(a, b, m):
    """İki metnin, uzunluğu m olan ortak bir parçası; yoksa None"""
    starts = {}
    for i, h in enumerate(hashes(a, m)):
        starts.setdefault(h, []).append(i)
    for i, h in enumerate(hashes(b, m)):
        piece = b[i : i + m]
        if any(a.startswith(piece, s) for s in starts.get(h, [])):
            return piece
    return None


def longest_shared(a, b):
    """İki metnin en uzun ortak parçası. Ortalama O(n log n)"""
    best = ""
    lo, hi = 1, min(len(a), len(b))
    while lo <= hi:
        mid = (lo + hi) // 2
        piece = shared_piece(a, b, mid)
        if piece is not None:
            best = piece
            lo = mid + 1  # daha uzunu da olabilir
        else:
            hi = mid - 1
    return best


if __name__ == "__main__":
    assert find("bir berber bir berbere", "berbere") == 15
    assert find("abab", "ba") == 1
    assert find("abc", "abcd") == -1
    assert find("abc", "") == 0

    assert longest_shared("the red fox ran", "a red fox sat") == " red fox "
    assert longest_shared("abc", "xyz") == ""
    assert longest_shared("", "abc") == ""

    text = "".join("ab"[i * i * 7 % 11 % 2] for i in range(300))
    for i in range(len(text) - 11):
        word = text[i : i + 12]
        assert find(text, word) == text.find(word)  # hazır aramayla aynı
    print("tamam")
