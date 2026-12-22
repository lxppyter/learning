def selection_sort(a):
    """Yerinde sıralar, yer değiştirme sayısını döndürür. Her zaman O(n²) karşılaştırma."""
    swaps = 0
    for i in range(len(a) - 1):
        smallest = i  # değeri değil index'i tut
        for j in range(i + 1, len(a)):
            if a[j] < a[smallest]:
                smallest = j
        if smallest != i:
            a[i], a[smallest] = a[smallest], a[i]  # tur başına en fazla bir yazma
            swaps += 1
    return swaps


def largest_k(items, k):
    """En büyük k eleman: k tur yeter. O(n · k)"""
    a = list(items)
    count = min(k, len(a))
    for i in range(count):
        largest = i
        for j in range(i + 1, len(a)):
            if a[j] > a[largest]:
                largest = j
        a[i], a[largest] = a[largest], a[i]
    return a[:count]


if __name__ == "__main__":
    a = [29, 10, 14, 37, 13]
    assert selection_sort(a) == 3  # dersteki tablo
    assert a == [10, 13, 14, 29, 37]

    assert selection_sort([1, 2, 3]) == 0
    assert selection_sort([]) == 0

    b = [(i * 37) % 100 for i in range(100)]
    assert selection_sort(b) <= 99
    assert b == list(range(100))

    assert largest_k([4, 9, 1, 7, 8], 3) == [9, 8, 7]
    assert largest_k([1], 5) == [1]
    print("tamam")
