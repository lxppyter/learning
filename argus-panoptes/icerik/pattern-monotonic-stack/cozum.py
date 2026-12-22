def days_until_warmer(temps):
    """Her gün için: daha sıcak bir güne kaç gün var? Yoksa 0. O(n)"""
    wait = [0] * len(temps)
    stack = []  # cevabını bekleyen günlerin index'leri
    for i, temp in enumerate(temps):
        while stack and temps[stack[-1]] < temp:
            j = stack.pop()
            wait[j] = i - j
        stack.append(i)
    return wait


def largest_rectangle(heights):
    """Histograma sığan en büyük dikdörtgenin alanı. O(n)"""
    stack, best = [], 0  # stack: boyları küçükten büyüğe giden sütunlar
    for i, current in enumerate([*heights, 0]):  # sondaki 0, stack'i boşaltır
        while stack and heights[stack[-1]] >= current:
            height = heights[stack.pop()]
            left = stack[-1] + 1 if stack else 0
            best = max(best, height * (i - left))
        stack.append(i)
    return best


if __name__ == "__main__":
    assert days_until_warmer([21, 19, 20, 24, 22, 25]) == [3, 1, 1, 2, 1, 0]
    assert days_until_warmer([20, 20]) == [0, 0]  # eşit, daha sıcak değildir
    assert largest_rectangle([3, 1, 4, 5, 2]) == 8
    assert largest_rectangle([2, 2, 2]) == 6
    assert largest_rectangle([]) == 0

    # Basit çözümle aynı sonuç: her başlangıçtan sağa uzat.
    wave = [i * 7919 % 101 for i in range(300)]
    slow = 0
    for i in range(len(wave)):
        low = wave[i]
        for j in range(i, len(wave)):
            low = min(low, wave[j])
            slow = max(slow, low * (j - i + 1))
    assert largest_rectangle(wave) == slow
    print("tamam")
