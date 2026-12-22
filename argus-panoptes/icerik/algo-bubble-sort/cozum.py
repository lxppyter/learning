def bubble_sort(a, key=lambda x: x):
    """Yerinde sıralar, yer değiştirme sayısını döndürür. O(n²), sıralı array'de O(n)."""
    swaps = 0
    for end in range(len(a) - 1, 0, -1):
        swapped = False  # her turun başında sıfırla
        for j in range(end):
            if key(a[j + 1]) < key(a[j]):
                a[j], a[j + 1] = a[j + 1], a[j]
                swapped = True
                swaps += 1
        if not swapped:
            break  # değişiklik yok: array sıralı
    return swaps


if __name__ == "__main__":
    a = [5, 1, 4, 2]
    bubble_sort(a)
    assert a == [1, 2, 4, 5]

    assert bubble_sort([3, 2, 1]) == 3  # ters çift sayısı
    assert bubble_sort([1, 2, 3]) == 0
    assert bubble_sort([]) == 0

    # Stability: yaşı eşit olanların sırası korunur.
    people = [("Ali", 30), ("Ece", 25), ("Can", 30), ("Su", 25)]
    bubble_sort(people, key=lambda p: p[1])
    assert [name for name, _ in people] == ["Ece", "Su", "Ali", "Can"]
    print("tamam")
