import random


def select_activities(items):
    """Çakışmayan en çok etkinlik: en erken biteni al. O(n log n)"""
    out, last_end = [], float("-inf")
    for start, end in sorted(items, key=lambda x: x[1]):
        if start >= last_end:  # uç uca değenler çakışmaz
            out.append((start, end))
            last_end = end
    return out


def brute_force(items):
    """Bütün seçenekleri dener. Yavaş (O(2ⁿ)) ama kesin doğru: greedy'yi sınamak için."""
    if not items:
        return 0
    (s, e), rest = items[0], items[1:]
    compatible = [x for x in rest if x[0] >= e or x[1] <= s]
    return max(brute_force(rest), 1 + brute_force(compatible))


def can_reach_end(a):
    """a[i]: i'den en fazla kaç adım atlanabilir. Sona ulaşılır mı? O(n)"""
    farthest = 0
    for i, jump in enumerate(a):
        if i > farthest:
            return False  # buraya hiç gelinemedi
        farthest = max(farthest, i + jump)
    return True


def content_children(needs, cookies):
    """En az isteyen çocuğa yeten en küçük kurabiye."""
    wanted, fed = sorted(needs), 0
    for c in sorted(cookies):
        if fed < len(wanted) and c >= wanted[fed]:
            fed += 1
    return fed


if __name__ == "__main__":
    day = [(9, 11), (9, 10), (11, 13), (10, 12), (13, 17), (12, 14)]
    assert select_activities(day) == [(9, 10), (10, 12), (12, 14)]
    assert len(select_activities([(9, 18), (10, 11), (12, 13)])) == 2
    assert len(select_activities([(9, 12), (11, 13), (12, 15)])) == 2

    # 300 küçük rastgele günde greedy, brute force ile aynı sonucu vermeli.
    rng = random.Random(7)
    for _ in range(300):
        starts = [rng.randrange(12) for _ in range(8)]
        items = [(s, s + rng.randint(1, 5)) for s in starts]
        assert len(select_activities(items)) == brute_force(items)

    assert can_reach_end([2, 3, 1, 1, 4])
    assert not can_reach_end([3, 2, 1, 0, 4])
    assert can_reach_end([0])
    assert content_children([1, 2, 5, 6, 7], [1, 3, 4, 5, 8]) == 4
    print("tamam")
