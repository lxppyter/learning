def has_duplicate_slow(emails):
    """Defne'nin ilk kodu: herkesi herkesle karşılaştır. O(n²) süre, O(1) bellek"""
    steps = 0
    for i in range(len(emails)):
        for j in range(i + 1, len(emails)):
            steps += 1
            if emails[i] == emails[j]:
                return True, steps
    return False, steps


def has_duplicate(emails):
    """Görülenleri sakla, her e-postaya bir kez bak. O(n) süre, O(n) bellek"""
    seen = set()
    for steps, email in enumerate(emails, 1):
        if email in seen:
            return True, steps
        seen.add(email)
    return False, len(emails)


def halvings(n):
    """n kaç kez ikiye bölününce 1'e iner? O(log n)"""
    steps = 0
    while n > 1:
        n //= 2
        steps += 1
    return steps


if __name__ == "__main__":
    def users(n):
        return [f"kullanici{i}@ornek.com" for i in range(n)]

    assert has_duplicate_slow(users(100)) == (False, 4950)
    assert has_duplicate(users(100)) == (False, 100)

    # Girdi 10 katına çıkınca: biri yaklaşık 100 kat, diğeri tam 10 kat iş yapar.
    assert has_duplicate_slow(users(1000)) == (False, 499_500)
    assert has_duplicate(users(1000)) == (False, 1000)

    assert has_duplicate_slow(["a", "b", "a"])[0] and has_duplicate(["a", "b", "a"])[0]
    assert not has_duplicate([])[0]

    assert halvings(1000) == 9  # log₂ 1000 ≈ 9,97
    assert halvings(1_000_000) == 19
    print("tamam")
