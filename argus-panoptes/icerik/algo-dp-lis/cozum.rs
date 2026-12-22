use std::cmp::Reverse;

// Düz dynamic programming: f[i] = i'inci elemanda biten en uzun seri. O(n²)
fn lis_length_slow(nums: &[i32]) -> usize {
    let mut f: Vec<usize> = Vec::new();
    for (i, x) in nums.iter().enumerate() {
        let best = (0..i).filter(|&j| nums[j] < *x).map(|j| f[j]).max().unwrap_or(0);
        f.push(best + 1);
    }
    f.into_iter().max().unwrap_or(0)
}

// En uzun artan serinin kendisi. O(n log n)
fn lis(nums: &[i32]) -> Vec<i32> {
    let mut tails: Vec<usize> = Vec::new(); // tails[k]: k + 1 uzunlukta, en küçük biten serinin son index'i
    let mut prev: Vec<Option<usize>> = Vec::new(); // prev[i]: seride i'den önceki index
    for (i, &x) in nums.iter().enumerate() {
        let k = tails.partition_point(|&t| nums[t] < x); // x'ten küçük olmayan ilk bitiş
        prev.push(if k > 0 { Some(tails[k - 1]) } else { None });
        if k == tails.len() {
            tails.push(i); // seri uzadı
        } else {
            tails[k] = i; // aynı uzunluk, daha küçük bitiş
        }
    }

    let mut out = Vec::new();
    let mut cur = tails.last().copied();
    while let Some(i) = cur {
        out.push(nums[i]);
        cur = prev[i];
    }
    out.reverse();
    out
}

// En fazla kaç zarf iç içe konur? Zarf: (en, boy). O(n log n)
fn nested_envelopes(envelopes: &[(i32, i32)]) -> usize {
    let mut sorted = envelopes.to_vec();
    // Enler eşitse büyük boy önce: aynı enden iki zarf seride yan yana gelemez.
    sorted.sort_by_key(|&(width, height)| (width, Reverse(height)));
    let heights: Vec<i32> = sorted.into_iter().map(|(_, height)| height).collect();
    lis(&heights).len()
}

// --- deneme ---
fn main() {
    let runs = [3, 1, 4, 2, 5, 9, 6];
    assert_eq!(lis(&runs), vec![1, 2, 5, 6]);
    assert_eq!(lis_length_slow(&runs), 4);
    assert_eq!(lis(&[2, 3, 1]), vec![2, 3]); // tails'in içi 1, 3 olurdu
    assert_eq!(lis(&[5, 4, 3, 2, 1]), vec![1]);
    assert_eq!(lis(&[7, 7, 7]), vec![7]); // eşitlik artış değildir
    assert!(lis(&[]).is_empty());

    let wave: Vec<i32> = (0..2000).map(|i| i * 7919 % 2003).collect();
    assert_eq!(lis(&wave).len(), lis_length_slow(&wave)); // iki yöntem aynı

    assert_eq!(nested_envelopes(&[(5, 4), (6, 4), (6, 7), (2, 3)]), 3);
    println!("tamam");
}
