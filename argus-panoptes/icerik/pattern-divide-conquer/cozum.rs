// Sıralı hâlini ve ters çift sayısını birlikte döndürür. O(n log n)
fn sort_and_count(nums: &[i32]) -> (Vec<i32>, usize) {
    if nums.len() <= 1 {
        return (nums.to_vec(), 0);
    }
    let (left, right) = nums.split_at(nums.len() / 2);
    let (left, a) = sort_and_count(left);
    let (right, b) = sort_and_count(right);

    let mut sorted = Vec::with_capacity(nums.len());
    let (mut inversions, mut i) = (a + b, 0);
    for x in right {
        while i < left.len() && left[i] <= x {
            sorted.push(left[i]);
            i += 1;
        }
        inversions += left.len() - i; // solda kalan herkes x'ten büyük
        sorted.push(x);
    }
    sorted.extend(&left[i..]);
    (sorted, inversions)
}

// Toplam, baştan en iyi parça, sondan en iyi parça, en iyi parça
struct Part {
    sum: i32,
    prefix: i32,
    suffix: i32,
    best: i32,
}

fn solve(nums: &[i32]) -> Part {
    if let [x] = *nums {
        return Part { sum: x, prefix: x, suffix: x, best: x };
    }
    let (left, right) = nums.split_at(nums.len() / 2);
    let (a, b) = (solve(left), solve(right));
    Part {
        sum: a.sum + b.sum,
        prefix: a.prefix.max(a.sum + b.prefix),
        suffix: b.suffix.max(b.sum + a.suffix),
        best: a.best.max(b.best).max(a.suffix + b.prefix), // son seçenek ortayı aşar
    }
}

// Toplamı en büyük olan parça. Liste boş olmamalı. O(n)
fn max_subarray(nums: &[i32]) -> i32 {
    solve(nums).best
}

// --- deneme ---
fn main() {
    assert_eq!(sort_and_count(&[3, 1, 4, 2]), (vec![1, 2, 3, 4], 3));
    assert_eq!(sort_and_count(&[2, 2, 2]).1, 0); // eşit çift ters değildir
    assert_eq!(sort_and_count(&[]).1, 0);
    let reversed: Vec<i32> = (1..=5000).rev().collect();
    assert_eq!(sort_and_count(&reversed).1, 5000 * 4999 / 2);

    assert_eq!(max_subarray(&[2, -5, 4, -1, 3, -6]), 6);
    assert_eq!(max_subarray(&[-3, -1, -2]), -1);
    assert_eq!(max_subarray(&[5]), 5);
    println!("tamam");
}
