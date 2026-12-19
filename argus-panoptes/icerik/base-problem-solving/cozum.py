import random


def two_sum_slow(nums, target):
    """Basit çözüm: bütün çiftler. O(n²), ama doğruluğundan emin olduğumuz ölçü"""
    for i in range(len(nums)):
        for j in range(i + 1, len(nums)):
            if nums[i] + nums[j] == target:
                return i, j
    return None


def two_sum(nums, target):
    """Boşa iş gitti: "eşini daha önce gördüm mü?" sorusu O(1). Toplam O(n)"""
    seen = {}  # sayı → index
    for j, x in enumerate(nums):
        if target - x in seen:
            return seen[target - x], j
        seen[x] = j  # önce ara, sonra not et: eleman kendisiyle eşleşmez
    return None


if __name__ == "__main__":
    assert two_sum([4, 9, 7, 2], 9) == (2, 3)
    assert two_sum([3, 3], 6) == (0, 1)
    assert two_sum([3], 6) is None
    assert two_sum([], 0) is None

    # İki çözümü yarıştır: küçük, rastgele girdilerde ikisi de aynı şeyi söylemeli.
    random.seed(7)
    for _ in range(2000):
        nums = [random.randint(-10, 10) for _ in range(random.randrange(8))]
        target = random.randint(-10, 10)
        fast = two_sum(nums, target)
        assert (fast is None) == (two_sum_slow(nums, target) is None)
        if fast:
            i, j = fast
            assert i < j and nums[i] + nums[j] == target
    print("tamam")
