def rotate(m):
    """Kare matrix'i yerinde, saat yönünde 90° döndürür. O(n²) süre"""
    for r in range(len(m)):
        for c in range(r + 1, len(m)):
            m[r][c], m[c][r] = m[c][r], m[r][c]  # transpose
    for row in m:
        row.reverse()


def spiral(m):
    """Dıştan içe dolanarak bütün hücreler. O(satır · sütun)"""
    out = []
    top, bottom, left, right = 0, len(m) - 1, 0, len(m[0]) - 1
    while top <= bottom and left <= right:
        out += [m[top][c] for c in range(left, right + 1)]
        top += 1
        out += [m[r][right] for r in range(top, bottom + 1)]
        right -= 1
        if top <= bottom:  # satır kaldıysa
            out += [m[bottom][c] for c in range(right, left - 1, -1)]
        bottom -= 1
        if left <= right:  # sütun kaldıysa
            out += [m[r][left] for r in range(bottom, top - 1, -1)]
        left += 1
    return out


def neighbours(m, r, c):
    """(r, c)'nin dört komşusundaki değerler; matrix'in dışına çıkanlar atlanır"""
    out = []
    for dr, dc in ((-1, 0), (0, 1), (1, 0), (0, -1)):  # yukarı, sağ, aşağı, sol
        if 0 <= r + dr < len(m) and 0 <= c + dc < len(m[0]):  # negatif index sondan sayardı
            out.append(m[r + dr][c + dc])
    return out


if __name__ == "__main__":
    photo = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
    assert neighbours(photo, 1, 1) == [2, 6, 8, 4]
    assert neighbours(photo, 0, 0) == [2, 4]  # köşede iki komşu var

    rotate(photo)
    assert photo == [[7, 4, 1], [8, 5, 2], [9, 6, 3]]
    for _ in range(3):  # dört kez döndürünce başa döner
        rotate(photo)
    assert photo == [[1, 2, 3], [4, 5, 6], [7, 8, 9]]

    assert spiral([[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]) == [1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]
    assert spiral([[1, 2, 3]]) == [1, 2, 3]  # tek satır iki kez okunmaz
    assert spiral([[1], [2], [3]]) == [1, 2, 3]
    print("tamam")
