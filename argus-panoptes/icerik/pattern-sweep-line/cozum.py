from itertools import accumulate


def busiest(visits):
    """(en çok kaç kişi, ne zaman başladı). Kimse yoksa (0, 0). O(n log n)"""
    events = [(enter, 1) for enter, _ in visits] + [(leave, -1) for _, leave in visits]
    inside, best = 0, (0, 0)
    for time, change in sorted(events):  # aynı anda önce çıkışlar (−1)
        inside += change
        if inside > best[0]:
            best = (inside, time)
    return best


def apply_ranges(n, ranges):
    """Her (from, to, amount) için aralığın tamamına (uçlar dahil) ekler. O(n + aralık sayısı)"""
    change = [0] * (n + 1)
    for start, end, amount in ranges:
        change[start] += amount
        change[end + 1] -= amount  # aralık bitti
    return list(accumulate(change[:n]))


if __name__ == "__main__":
    assert busiest([(9, 12), (10, 11), (11, 14), (11, 12), (13, 15)]) == (3, 11)
    assert busiest([(10, 11), (11, 12)]) == (1, 10)  # biri çıkarken diğeri giriyor
    assert busiest([]) == (0, 0)

    assert apply_ranges(6, [(0, 2, 10), (1, 4, 5), (3, 5, 2)]) == [10, 15, 15, 7, 7, 2]
    assert apply_ranges(3, []) == [0, 0, 0]
    print("tamam")
