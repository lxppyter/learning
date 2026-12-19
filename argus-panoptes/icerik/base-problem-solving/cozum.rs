use std::collections::HashMap;

// Basit çözüm: bütün çiftler. O(n²), ama doğruluğundan emin olduğumuz ölçü
fn two_sum_slow(nums: &[i32], target: i32) -> Option<(usize, usize)> {
    for i in 0..nums.len() {
        for j in i + 1..nums.len() {
            if nums[i] + nums[j] == target {
                return Some((i, j));
            }
        }
    }
    None
}

// Boşa iş gitti: "eşini daha önce gördüm mü?" sorusu O(1). Toplam O(n)
fn two_sum(nums: &[i32], target: i32) -> Option<(usize, usize)> {
    let mut seen = HashMap::new(); // sayı → index
    for (j, &x) in nums.iter().enumerate() {
        if let Some(&i) = seen.get(&(target - x)) {
            return Some((i, j));
        }
        seen.insert(x, j); // önce ara, sonra not et: eleman kendisiyle eşleşmez
    }
    None
}

// --- deneme ---
fn main() {
    assert_eq!(two_sum(&[4, 9, 7, 2], 9), Some((2, 3)));
    assert_eq!(two_sum(&[3, 3], 6), Some((0, 1)));
    assert_eq!(two_sum(&[3], 6), None);
    assert_eq!(two_sum(&[], 0), None);

    // İki çözümü yarıştır: küçük, rastgele girdilerde ikisi de aynı şeyi söylemeli.
    let mut seed: u64 = 7;
    let mut random = |n: u64| {
        seed = seed * 48271 % 2147483647;
        (seed % n) as i32
    };
    for _ in 0..2000 {
        let nums: Vec<i32> = (0..random(8)).map(|_| random(21) - 10).collect();
        let target = random(21) - 10;
        let fast = two_sum(&nums, target);
        assert_eq!(fast.is_some(), two_sum_slow(&nums, target).is_some());
        if let Some((i, j)) = fast {
            assert!(i < j && nums[i] + nums[j] == target);
        }
    }
    println!("tamam");
}
