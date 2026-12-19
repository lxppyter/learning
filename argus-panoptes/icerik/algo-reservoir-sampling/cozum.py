import random
from collections import Counter


def sample(stream, k):
    """Uzunluğu bilinmeyen akıştan eşit şansla k eleman. O(n), bellek O(k)"""
    chosen = []
    for seen, item in enumerate(stream, start=1):
        if len(chosen) < k:
            chosen.append(item)  # yer var
            continue
        spot = random.randrange(seen)
        if spot < k:  # k / seen ihtimalle girer
            chosen[spot] = item
    return chosen


def shuffle(items):
    """Fisher-Yates: listeyi yerinde karıştırır. O(n)"""
    for i in range(len(items) - 1, 0, -1):
        j = random.randrange(i + 1)  # henüz yerleşmeyenlerden biri
        items[i], items[j] = items[j], items[i]
    return items


if __name__ == "__main__":
    random.seed(1)
    assert sample([1, 2], 5) == [1, 2]  # akış kısa: hepsi
    assert sample([], 3) == []

    # 5 elemandan 2'si: her biri denemelerin 2/5'inde seçilmeli
    picked = Counter(x for _ in range(50_000) for x in sample(range(5), 2))
    assert len(picked) == 5
    assert all(abs(times - 20_000) < 1_000 for times in picked.values())

    # 3 elemanın 6 sıralaması eşit sıklıkta çıkmalı
    orders = Counter("".join(shuffle(list("abc"))) for _ in range(60_000))
    assert len(orders) == 6
    assert all(abs(times - 10_000) < 900 for times in orders.values())
    print("tamam")
