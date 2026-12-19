def lcs_table(a, b):
    """f[i][j]: a'nın ilk i, b'nin ilk j elemanının en uzun ortak kısmı. O(n · m)"""
    f = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
    for i, x in enumerate(a, 1):
        for j, y in enumerate(b, 1):
            f[i][j] = f[i - 1][j - 1] + 1 if x == y else max(f[i - 1][j], f[i][j - 1])
    return f


def diff(a, b):
    """"  x" değişmedi, "- x" silindi, "+ x" eklendi"""
    f, out = lcs_table(a, b), []
    i, j = len(a), len(b)
    while i > 0 or j > 0:
        if i > 0 and j > 0 and a[i - 1] == b[j - 1]:
            i, j = i - 1, j - 1
            out.append("  " + a[i])
        elif j > 0 and (i == 0 or f[i][j - 1] >= f[i - 1][j]):
            j -= 1
            out.append("+ " + b[j])
        else:
            i -= 1
            out.append("- " + a[i])
    return out[::-1]


def edit_distance(a, b):
    """a'yı b'ye çevirmek için en az silme, ekleme ve değiştirme. O(n · m) süre, O(m) alan"""
    prev = list(range(len(b) + 1))  # boştan b'ye: j ekleme
    for i, x in enumerate(a, 1):
        row = [i]  # boşa inmek: i silme
        for j, y in enumerate(b, 1):
            replace = prev[j - 1] + (x != y)
            row.append(min(replace, prev[j] + 1, row[j - 1] + 1))
        prev = row
    return prev[-1]


if __name__ == "__main__":
    def lcs(a, b):
        return lcs_table(a, b)[-1][-1]

    assert lcs("KALEM", "KEMAL") == 3
    assert lcs("ABCB", "BDCB") == 3
    assert lcs("", "ABC") == 0

    assert diff("KALEM", "KEMAL") == ["  K", "- A", "- L", "  E", "  M", "+ A", "+ L"]
    assert diff(["bir", "iki"], ["sıfır", "bir", "iki"]) == ["+ sıfır", "  bir", "  iki"]
    assert diff(["bir"], []) == ["- bir"]

    assert edit_distance("kitten", "sitting") == 3
    assert edit_distance("", "abc") == 3
    print("tamam")
