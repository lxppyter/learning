def cut_cost(length, cuts):
    """Kalası verilen noktalardan kesmenin en düşük ücreti; her kesim parçanın boyu kadar. O(n³)"""
    points = [0, *sorted(cuts), length]
    n = len(points)
    f = [[0] * n for _ in range(n)]  # f[i][j]: i ile j noktası arası
    for gap in range(2, n):  # kısa parçadan uzuna
        for i in range(n - gap):
            j = i + gap
            best = min(f[i][k] + f[k][j] for k in range(i + 1, j))  # ilk kesim k'da
            f[i][j] = points[j] - points[i] + best
    return f[0][-1]


def longest_palindrome(s):
    """Harf silerek elde edilen en uzun palindrome'un boyu. O(n²)"""
    if not s:
        return 0
    n = len(s)
    f = [[0] * n for _ in range(n)]  # f[i][j]: s[i..j]
    for i in reversed(range(n)):  # f[i+1] hazır olsun diye sondan başa
        f[i][i] = 1
        for j in range(i + 1, n):
            f[i][j] = f[i + 1][j - 1] + 2 if s[i] == s[j] else max(f[i + 1][j], f[i][j - 1])
    return f[0][-1]


if __name__ == "__main__":
    assert cut_cost(10, [2, 4, 7]) == 20
    assert cut_cost(10, [7, 2, 4]) == 20  # sıra önemli değil
    assert cut_cost(10, [3]) == 10
    assert cut_cost(10, []) == 0

    assert longest_palindrome("KAYMAK") == 5  # KAYAK
    assert longest_palindrome("ABC") == 1
    assert longest_palindrome("AA") == 2
    assert longest_palindrome("") == 0
    print("tamam")
