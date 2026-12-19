use std::cmp::Reverse;

// Değerler 0 ile max arasında. Karşılaştırma yok, sayma var: O(n + max)
fn counting_sort(nums: &[usize], max: usize) -> Vec<usize> {
    let mut counts = vec![0; max + 1];
    for &x in nums {
        counts[x] += 1;
    }
    counts.iter().enumerate().flat_map(|(value, &count)| std::iter::repeat_n(value, count)).collect()
}

// Negatif olmayan tam sayılar, en sağdaki basamaktan başlayarak. O(basamak · n)
fn radix_sort(nums: &[usize]) -> Vec<usize> {
    let mut nums = nums.to_vec();
    let max = nums.iter().copied().max().unwrap_or(0);
    let mut unit = 1;
    while unit <= max {
        let mut buckets = vec![Vec::new(); 10];
        for x in nums {
            buckets[x / unit % 10].push(x); // sona ekle: stable kalır
        }
        nums = buckets.concat();
        unit *= 10;
    }
    nums
}

// (ad, puan): puana göre büyükten küçüğe, eşitse ada göre. O(n log n)
fn ranking(students: &[(&'static str, u32)]) -> Vec<&'static str> {
    let mut sorted = students.to_vec();
    sorted.sort_by_key(|&(name, score)| (Reverse(score), name));
    sorted.into_iter().map(|(name, _)| name).collect()
}

// --- deneme ---
fn main() {
    assert_eq!(counting_sort(&[3, 1, 3, 0, 1, 3], 3), vec![0, 1, 1, 3, 3, 3]);
    assert!(counting_sort(&[], 120).is_empty());

    assert_eq!(radix_sort(&[170, 45, 75, 90, 802, 24, 2, 66]), vec![2, 24, 45, 66, 75, 90, 170, 802]);
    assert_eq!(radix_sort(&[0, 0]), vec![0, 0]);

    let many: Vec<usize> = (0..50_000).map(|i| i * 7919 % 100_003).collect();
    let mut expected = many.clone();
    expected.sort();
    assert_eq!(radix_sort(&many), expected);

    assert_eq!(ranking(&[("Ece", 85), ("Can", 90), ("Ada", 85)]), vec!["Can", "Ada", "Ece"]);
    println!("tamam");
}
