from collections import Counter
from itertools import groupby


def is_anagram(a, b):
    """Aynı harfler, aynı sayıda mı? O(n)"""
    return Counter(a) == Counter(b)


def compress(s):
    """ "aaabcc" → "a3bc2". Parçalar listede toplanır, en sonda bir kez birleşir: O(n)"""
    parts = []
    for ch, group in groupby(s):  # yan yana gelen aynı harfler
        count = len(list(group))
        parts.append(ch if count == 1 else f"{ch}{count}")
    return "".join(parts)


def longest_palindrome(s):
    """Tersten de aynı okunan en uzun parça: her ortadan dışa açıl. O(n²) süre, O(1) alan"""
    best = ""
    for center in range(2 * len(s) - 1):
        left = center // 2  # çift center bir harf, tek center iki harfin arası
        right = left + center % 2
        while left >= 0 and right < len(s) and s[left] == s[right]:
            left -= 1
            right += 1
        if right - left - 1 > len(best):
            best = s[left + 1 : right]
    return best


if __name__ == "__main__":
    assert is_anagram("KABAK", "BAKKA")
    assert not is_anagram("KABAK", "BAKAR")
    assert not is_anagram("aab", "ab")

    assert compress("aaabcc") == "a3bc2"
    assert compress("abc") == "abc"
    assert compress("") == ""

    assert longest_palindrome("kabakta") == "kabak"
    assert longest_palindrome("xabbay") == "abba"  # orta, iki harfin arası
    assert longest_palindrome("") == ""
    print("tamam")
