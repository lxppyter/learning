use std::collections::HashMap;

// Bütün seçimlerin toplamları (boş seçim dahil). O(2ⁿ)
fn subset_sums(items: &[i64]) -> Vec<i64> {
    let mut sums = vec![0];
    for x in items {
        let with: Vec<i64> = sums.iter().map(|s| s + x).collect();
        sums.extend(with); // x'siz ve x'li
    }
    sums
}

fn halves(items: &[i64]) -> (Vec<i64>, Vec<i64>) {
    let (left, right) = items.split_at(items.len() / 2);
    (subset_sums(left), subset_sums(right))
}

// Kapasiteyi aşmayan en büyük toplam. O(2^(n/2) · n)
fn best_fit(sizes: &[i64], capacity: i64) -> i64 {
    let (mut left, mut right) = halves(sizes);
    left.sort_unstable();
    right.sort_unstable();
    let mut best = 0;
    for sum in left {
        // Sol büyüdükçe sağ küçülür: sığmayanlar bir daha gerekmez
        while right.last().is_some_and(|r| sum + r > capacity) {
            right.pop();
        }
        match right.last() {
            Some(r) => best = best.max(sum + r),
            None => break,
        }
    }
    best
}

// Toplamı tam hedef olan kaç seçim var? Ortalama O(2^(n/2))
fn count_subsets(nums: &[i64], target: i64) -> usize {
    let (left, right) = halves(nums);
    let mut seen: HashMap<i64, usize> = HashMap::new();
    for sum in right {
        *seen.entry(sum).or_default() += 1;
    }
    left.iter().filter_map(|sum| seen.get(&(target - sum))).sum()
}

// --- deneme ---
fn main() {
    assert_eq!(best_fit(&[8, 15, 21, 34], 50), 49); // 15 + 34
    assert_eq!(best_fit(&[60, 70], 50), 0); // hiçbiri sığmıyor
    assert_eq!(best_fit(&[], 50), 0);
    assert_eq!(count_subsets(&[1, 2, 3, 4], 5), 2);
    assert_eq!(count_subsets(&[1, -1, 2], 2), 2); // {2} ve {1, -1, 2}
    assert_eq!(count_subsets(&[], 0), 1);

    // 40 eleman: 1, 2, 4, 8… ile kapasiteye kadar her toplam kurulabilir
    let powers: Vec<i64> = (0..40).map(|i| 1 << i).collect();
    assert_eq!(best_fit(&powers, 123_456_789_012), 123_456_789_012);

    let items: Vec<i64> = (0..14).map(|i| i * 7919 % 211 + 1).collect();
    for cap in (0..1500).step_by(37) {
        let slow = subset_sums(&items).into_iter().filter(|&s| s <= cap).max();
        assert_eq!(Some(best_fit(&items, cap)), slow); // hepsini denemekle aynı
    }
    println!("tamam");
}
