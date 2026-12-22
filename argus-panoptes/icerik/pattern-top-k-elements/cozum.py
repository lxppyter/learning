import heapq
from collections import Counter


def top_k(items, k, score=lambda x: x):
    """En yüksek puanlı k eleman, büyükten küçüğe. O(n log k) süre, O(k) alan.
    Hazırı: heapq.nlargest(k, items, key=score)"""
    if k < 1:
        return []
    heap = []  # (puan, sıra, eleman); root: en zayıf finalist
    for i, x in enumerate(items):
        # -i: eşit puanda önce gelen kalır; elemanlar da karşılaştırılmaz.
        entry = (score(x), -i, x)
        if len(heap) < k:
            heapq.heappush(heap, entry)
        elif entry > heap[0]:
            heapq.heapreplace(heap, entry)
    return [x for _, _, x in sorted(heap, reverse=True)]


def top_frequent(items, k):
    """En sık geçen k eleman."""
    counts = Counter(items)
    return top_k(counts, k, score=counts.get)


def top_frequent_buckets(items, k):
    """Aynı soru bucket'larla, O(n): buckets[s] = s kez geçenler."""
    buckets = [[] for _ in range(len(items) + 1)]
    for x, n in Counter(items).items():
        buckets[n].append(x)
    return [x for bucket in reversed(buckets) for x in bucket][:k]


def closest(points, k):
    """Merkeze en yakın k nokta: puanı eksi uzaklık yapınca "en büyük" "en yakın" olur."""
    return top_k(points, k, score=lambda p: -(p[0] ** 2 + p[1] ** 2))  # karekök gerekmez


if __name__ == "__main__":
    nums = [5, 1, 9, 3, 7, 6]
    assert top_k(nums, 3) == [9, 7, 6] == heapq.nlargest(3, nums)
    assert top_k(nums, 3)[-1] == 6  # 3. en büyük
    assert top_k([2, 1], 5) == [2, 1]
    assert top_k([1], 0) == []

    songs = list("abacbad")
    assert top_frequent(songs, 2) == ["a", "b"]
    assert top_frequent_buckets(songs, 2) == ["a", "b"]

    assert closest([(1, 3), (-2, 2), (5, 0), (0, 1)], 2) == [(0, 1), (-2, 2)]

    many = ((i * 7919) % 100_003 for i in range(100_003))  # generator: veri bellekte durmuyor
    assert top_k(many, 3) == [100_002, 100_001, 100_000]
    print("tamam")
