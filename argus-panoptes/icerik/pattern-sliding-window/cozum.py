from collections import deque


def max_sum(a, k):
    """Boyu k olan window'ların en büyük toplamı. O(n)"""
    if not 1 <= k <= len(a):
        return None
    best = total = sum(a[:k])
    for i in range(k, len(a)):
        total += a[i] - a[i - k]  # gireni ekle, çıkanı çıkar
        best = max(best, total)
    return best


def longest_unique(s):
    """Tekrar eden harf içermeyen en uzun parçanın boyu. O(n)"""
    last, left, best = {}, 0, 0  # last: harf -> son görüldüğü yer
    for right, ch in enumerate(s):
        left = max(left, last.get(ch, -1) + 1)  # sol uç geri gitmez
        last[ch] = right
        best = max(best, right - left + 1)
    return best


def shortest_at_least(a, target):
    """Pozitif sayılarda toplamı en az target olan en kısa parça; yoksa 0. O(n)"""
    best, total, left = len(a) + 1, 0, 0
    for right, x in enumerate(a):
        total += x
        while total >= target:
            best = min(best, right - left + 1)  # küçültmeden önce kaydet
            total -= a[left]
            left += 1
    return 0 if best > len(a) else best


def window_max(a, k):
    """Her window'un en büyüğü: değerleri azalan sırada tutan index queue'su. O(n)"""
    q, out = deque(), []
    for i, x in enumerate(a):
        while q and a[q[-1]] <= x:
            q.pop()  # artık en büyük olamaz
        q.append(i)
        if q[0] <= i - k:
            q.popleft()  # window'dan çıktı
        if i >= k - 1:
            out.append(a[q[0]])
    return out


if __name__ == "__main__":
    assert max_sum([2, 1, 5, 1, 3, 2], 3) == 9
    assert max_sum([1, 2], 3) is None

    assert longest_unique("abcab") == 3
    assert longest_unique("abba") == 2  # sol uç geri gitmemeli
    assert longest_unique("") == 0
    assert longest_unique("aaaa") == 1

    assert shortest_at_least([2, 3, 1, 2, 4, 3], 7) == 2
    assert shortest_at_least([1, 1, 1], 10) == 0

    assert window_max([1, 3, -1, -3, 5, 3, 6, 7], 3) == [3, 3, 5, 5, 6, 7]
    assert window_max([9, 8, 7], 1) == [9, 8, 7]
    print("tamam")
