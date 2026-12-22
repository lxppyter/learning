def merge(intervals):
    """Uç uca değenler de birleşir. O(n log n)"""
    out = []
    for start, end in sorted(intervals):
        if out and start <= out[-1][1]:
            out[-1] = (out[-1][0], max(out[-1][1], end))  # içteki interval kısaltmasın
        else:
            out.append((start, end))
    return out


def insert(intervals, new):
    """Sıralı ve çakışmayan listeye ekleme. O(n)"""
    start, end = new
    before = [x for x in intervals if x[1] < start]
    after = [x for x in intervals if x[0] > end]
    for s, e in intervals[len(before):len(intervals) - len(after)]:
        start, end = min(start, s), max(end, e)
    return [*before, (start, end), *after]


def max_overlap(intervals):
    """Aynı anda en fazla kaç interval açık? (kaç oda gerekir) O(n log n)"""
    # -1, +1'den küçük olduğu için aynı saatte önce bitişler işlenir.
    events = sorted([(s, +1) for s, _ in intervals] + [(e, -1) for _, e in intervals])
    best = active = 0
    for _, change in events:
        active += change
        best = max(best, active)
    return best


if __name__ == "__main__":
    meetings = [(9, 10), (13, 15), (9, 11), (14, 16)]
    assert merge(meetings) == [(9, 11), (13, 16)]
    assert meetings[0] == (9, 10)  # girdi bozulmadı
    assert merge([(1, 4), (2, 3), (5, 7), (6, 8), (8, 9)]) == [(1, 4), (5, 9)]
    assert merge([]) == []

    assert insert([(1, 2), (3, 5), (6, 7), (8, 10), (12, 16)], (4, 8)) == [(1, 2), (3, 10), (12, 16)]
    assert insert([], (4, 8)) == [(4, 8)]
    assert insert([(5, 6)], (1, 2)) == [(1, 2), (5, 6)]

    assert max_overlap(meetings) == 2
    assert max_overlap([(9, 10), (10, 11)]) == 1  # oda boşaldı
    assert max_overlap([]) == 0
    print("tamam")
