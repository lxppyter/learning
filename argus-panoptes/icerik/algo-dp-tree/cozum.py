# children[i]: i'nin child'ları; root 0.


def best_party(value, children):
    """Kimse parent'ıyla birlikte seçilmeden en büyük toplam. O(n)"""

    def solve(node):
        """Alt tree için (node seçilirse, seçilmezse) en iyi toplamlar"""
        take, skip = value[node], 0
        for child in children[node]:
            child_take, child_skip = solve(child)
            take += child_skip
            skip += max(child_take, child_skip)
        return take, skip

    return max(solve(0))


def diameter(children):
    """En uzak iki node arasındaki edge sayısı. O(n)"""
    best = 0

    def depth(node):
        nonlocal best
        longest = 0  # şimdiye kadarki en derin kol
        for child in children[node]:
            arm = depth(child) + 1
            best = max(best, longest + arm)  # iki kolu burada birleştir
            longest = max(longest, arm)
        return longest  # yukarıya yalnızca tek kol

    depth(0)
    return best


if __name__ == "__main__":
    company = [[1, 2], [3, 4], [5], [], [], []]
    assert best_party([4, 4, 7, 2, 5, 1], company) == 14  # 2, 3 ve 4
    assert best_party([9], [[]]) == 9
    assert best_party([2, 7, 9, 3, 1], [[1], [2], [3], [4], []]) == 12  # zincir: 2 + 9 + 1

    assert diameter(company) == 4  # 3 → 1 → 0 → 2 → 5
    assert diameter([[]]) == 0
    # En uzun yol root'tan geçmiyor: 4 → 2 → 1 → 3 → 5
    assert diameter([[1], [2, 3], [4], [5], [], []]) == 4
    print("tamam")
