from itertools import permutations as ready_permutations


def subsets(nums):
    """Bütün farklı subset'ler. O(n · 2ⁿ)"""
    a, out, path = sorted(nums), [], []  # eşitler yan yana gelsin

    def go(start):
        out.append(path[:])  # kopya: path değişmeye devam edecek
        for i in range(start, len(a)):
            if i > start and a[i] == a[i - 1]:
                continue  # aynı seviyede aynı değer
            path.append(a[i])  # seç
            go(i + 1)  # ilerle
            path.pop()  # geri al

    go(0)
    return out


def permutations(nums):
    """Bütün sıralamalar. O(n · n!)"""
    out, path, used = [], [], [False] * len(nums)

    def go():
        if len(path) == len(nums):
            out.append(path[:])
            return
        for i, x in enumerate(nums):
            if used[i]:
                continue
            used[i] = True
            path.append(x)
            go()
            path.pop()
            used[i] = False

    go()
    return out


def combination_sum(nums, target):
    """Toplamı target olan combination'lar; her sayı istenildiği kadar kullanılabilir."""
    a, out, path = sorted(nums), [], []

    def go(start, left):
        if left == 0:
            out.append(path[:])
        for i in range(start, len(a)):
            if a[i] > left:
                break  # sağındakiler de büyük: buda
            path.append(a[i])
            go(i, left - a[i])  # i: aynı sayı tekrar seçilebilir
            path.pop()

    go(0, target)
    return out


def queens(n):
    """n vezir: (çözümler, yerleştirilen vezir sayısı). Çözüm, satır satır sütun numaraları."""
    solutions, path, cols, down, up = [], [], set(), set(), set()
    placed = 0

    def go(r):
        nonlocal placed
        if r == n:
            solutions.append(path[:])
            return
        for c in range(n):
            if c in cols or r - c in down or r + c in up:
                continue  # buda
            placed += 1
            path.append(c), cols.add(c), down.add(r - c), up.add(r + c)
            go(r + 1)
            path.pop(), cols.remove(c), down.remove(r - c), up.remove(r + c)

    go(0)
    return solutions, placed


if __name__ == "__main__":
    assert subsets([1, 2, 3]) == [[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]]
    assert len(subsets([1, 2, 2])) == 6  # tekrarsız
    assert permutations([1, 2, 3, 4]) == [list(p) for p in ready_permutations([1, 2, 3, 4])]
    assert combination_sum([7, 2, 3, 6], 7) == [[2, 2, 3], [7]]
    assert combination_sum([2], 3) == []

    assert queens(4)[0] == [[1, 3, 0, 2], [2, 0, 3, 1]]
    assert queens(3)[0] == []
    solutions, placed = queens(8)
    assert len(solutions) == 92
    assert placed == 2056  # pruning sayesinde 16,8 milyon yerine
    print("tamam")
