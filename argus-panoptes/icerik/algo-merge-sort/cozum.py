def merge_sort(items, key=lambda x: x):
    """Kararlı sıralama. (sıralı liste, ters çift sayısı) döndürür. O(n log n), ek alan O(n)"""
    a = list(items)
    buf = a[:]  # tek yardımcı dizi yeter

    def sort(lo, hi):  # [lo, hi) aralığı
        if hi - lo < 2:
            return 0  # 0 ya da 1 eleman sıralıdır
        mid = (lo + hi) // 2
        inversions = sort(lo, mid) + sort(mid, hi)
        i, j = lo, mid
        for k in range(lo, hi):
            # Eşitlikte soldakini al: kararlılık buradan gelir.
            if j >= hi or (i < mid and key(a[i]) <= key(a[j])):
                buf[k] = a[i]
                i += 1
            else:
                inversions += mid - i  # sağdaki, soldaki kalanların hepsinden küçük
                buf[k] = a[j]
                j += 1
        a[lo:hi] = buf[lo:hi]
        return inversions

    inversions = sort(0, len(a))
    return a, inversions


if __name__ == "__main__":
    assert merge_sort([38, 27, 43, 3])[0] == [3, 27, 38, 43]
    assert merge_sort([])[0] == []
    assert merge_sort([1])[0] == [1]

    assert merge_sort([3, 1, 2])[1] == 2
    assert merge_sort([5, 4, 3, 2, 1])[1] == 10
    assert merge_sort([2, 2, 2])[1] == 0

    people = [("Ali", 30), ("Ece", 25), ("Can", 30), ("Su", 25)]
    assert [n for n, _ in merge_sort(people, key=lambda p: p[1])[0]] == ["Ece", "Su", "Ali", "Can"]

    big = [(i * 7919) % 10_007 for i in range(10_007)]
    assert merge_sort(big)[0] == list(range(10_007))
    print("tamam")
