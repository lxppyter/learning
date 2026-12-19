from bisect import bisect_left, bisect_right


def suffix_array(text):
    """Suffix'lerin başlangıç yerleri, alfabetik sırada. O(n log² n)"""
    n = len(text)
    order = list(range(n))
    rank = [ord(ch) for ch in text]
    k = 1
    while True:
        # İlk 2k harfin özeti: kendi numarası, k ilerinin numarası (metin bittiyse -1)
        key = [(rank[i], rank[i + k] if i + k < n else -1) for i in range(n)]
        order.sort(key=key.__getitem__)
        rank = [0] * n
        for before, start in zip(order, order[1:]):
            rank[start] = rank[before] + (key[before] < key[start])
        if n == 0 or rank[order[-1]] == n - 1:  # bütün numaralar farklı
            return order
        k *= 2


def lcp_array(text, order):
    """lcp[i]: sıradaki i'nci suffix ile bir öncekinin ortak başı. O(n)"""
    n = len(text)
    rank = [0] * n
    for i, start in enumerate(order):
        rank[start] = i
    lcp = [0] * n
    same = 0
    for i in range(n):
        if rank[i] == 0:
            same = 0
            continue
        before = order[rank[i] - 1]
        while max(i, before) + same < n and text[i + same] == text[before + same]:
            same += 1
        lcp[rank[i]] = same
        same = max(0, same - 1)  # bir sonraki suffix en az bu kadar ortak
    return lcp


def count(text, order, word):
    """word metinde kaç kez geçiyor? O(m log n)"""

    def head(start):
        return text[start : start + len(word)]

    return bisect_right(order, word, key=head) - bisect_left(order, word, key=head)


def longest_repeat(text):
    """En az iki kez geçen en uzun parça"""
    order = suffix_array(text)
    lcp = lcp_array(text, order)
    best = max(lcp, default=0)
    if best == 0:
        return ""
    start = order[lcp.index(best)]
    return text[start : start + best]


if __name__ == "__main__":
    order = suffix_array("banana")
    assert order == [5, 3, 1, 0, 4, 2]
    assert lcp_array("banana", order) == [0, 1, 3, 0, 0, 2]
    assert count("banana", order, "ana") == 2
    assert count("banana", order, "nan") == 1
    assert count("banana", order, "x") == 0
    assert longest_repeat("banana") == "ana"
    assert longest_repeat("abc") == ""
    assert longest_repeat("") == ""

    text = "".join("ab"[i * i * 7 % 13 % 2] for i in range(400))
    slow = sorted(range(len(text)), key=lambda i: text[i:])
    assert suffix_array(text) == slow  # doğrudan sıralamayla aynı
    print("tamam")
