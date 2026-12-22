def sift_down(a, i, size):
    """a[i]'yi, ilk size elemandan oluşan max-heap içinde yerine indirir. O(log n)"""
    while True:
        largest = i
        for c in (2 * i + 1, 2 * i + 2):
            if c < size and a[c] > a[largest]:
                largest = c
        if largest == i:
            return
        a[i], a[largest] = a[largest], a[i]
        i = largest


def build_max_heap(a):
    for i in range(len(a) // 2 - 1, -1, -1):  # O(n)
        sift_down(a, i, len(a))


def heap_sort(a):
    """Yerinde sıralar. En kötü durumda da O(n log n), ek alan O(1)."""
    build_max_heap(a)
    for end in range(len(a) - 1, 0, -1):
        a[0], a[end] = a[end], a[0]  # en büyük yerine oturdu
        sift_down(a, 0, end)  # heap'in güncel boyutu: end


def largest_k(items, k):
    """En büyük k eleman, büyükten küçüğe. O(n + k log n)"""
    a, out = list(items), []
    build_max_heap(a)
    for end in range(len(a) - 1, -1, -1):
        if len(out) == k:
            break
        out.append(a[0])
        a[0], a[end] = a[end], a[0]
        sift_down(a, 0, end)
    return out


if __name__ == "__main__":
    h = [4, 10, 3, 5, 1]
    build_max_heap(h)
    assert h == [10, 5, 3, 4, 1]  # dersteki heap
    heap_sort(h)
    assert h == [1, 3, 4, 5, 10]

    for data in ([], [1], [2, 1], [3, 3, 3], [5, -2, 0, 9, -7, 5]):
        want = sorted(data)
        heap_sort(data)
        assert data == want
    big = [(i * 7919) % 10_007 for i in range(10_007)]
    heap_sort(big)
    assert big == list(range(10_007))

    assert largest_k([4, 10, 3, 5, 1], 2) == [10, 5]
    assert largest_k([1], 3) == [1]
    print("tamam")
