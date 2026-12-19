use std::cmp::Ordering;

// Sıralı array'de toplamı target olan çiftin index'leri. O(n) süre, O(1) alan
fn pair_with_sum(a: &[i32], target: i32) -> Option<(usize, usize)> {
    let (mut lo, mut hi) = (0, a.len().checked_sub(1)?); // boş array'de None
    while lo < hi {
        match (a[lo] + a[hi]).cmp(&target) {
            Ordering::Equal => return Some((lo, hi)),
            Ordering::Less => lo += 1,    // a[lo], kalan en büyükle bile yetmedi
            Ordering::Greater => hi -= 1, // a[hi], kalan en küçükle bile fazla
        }
    }
    None
}

// Sıralı Vec'ten tekrarları yerinde siler (hazırı: a.dedup()).
fn dedupe(a: &mut Vec<i32>) {
    let mut write = 0;
    for read in 0..a.len() {
        if write == 0 || a[read] != a[write - 1] {
            a[write] = a[read];
            write += 1;
        }
    }
    a.truncate(write);
}

// Toplamı 0 olan farklı üçlüler. O(n²)
fn three_sum(nums: &[i32]) -> Vec<[i32; 3]> {
    let mut a = nums.to_vec();
    a.sort_unstable();
    let mut out = Vec::new();
    for i in 0..a.len().saturating_sub(2) {
        if i > 0 && a[i] == a[i - 1] {
            continue; // aynı ilk eleman
        }
        let (mut lo, mut hi) = (i + 1, a.len() - 1);
        while lo < hi {
            match (a[i] + a[lo] + a[hi]).cmp(&0) {
                Ordering::Less => lo += 1,
                Ordering::Greater => hi -= 1,
                Ordering::Equal => {
                    out.push([a[i], a[lo], a[hi]]);
                    lo += 1;
                    while lo < hi && a[lo] == a[lo - 1] {
                        lo += 1; // aynı ikinci eleman
                    }
                }
            }
        }
    }
    out
}

// --- deneme ---
fn main() {
    assert_eq!(pair_with_sum(&[5, 20, 35, 45, 60, 80, 110], 100), Some((1, 5))); // 20 + 80
    assert_eq!(pair_with_sum(&[1, 4, 6, 8, 11], 14), Some((2, 3)));
    assert_eq!(pair_with_sum(&[50], 100), None); // kendisiyle eşleşmez
    assert_eq!(pair_with_sum(&[], 100), None);

    let mut a = vec![1, 1, 2, 2, 3];
    dedupe(&mut a);
    assert_eq!(a, vec![1, 2, 3]);

    assert_eq!(three_sum(&[-1, 0, 1, 2, -1, -4]), vec![[-1, -1, 2], [-1, 0, 1]]);
    assert_eq!(three_sum(&[0, 0, 0, 0]), vec![[0, 0, 0]]);
    assert!(three_sum(&[1, 2, 3]).is_empty());
    println!("tamam");
}
