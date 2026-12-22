// [lo, hi] içinde ok(x) doğru olan ilk x. ok: hayır … hayır evet … evet; hi'da doğru olmalı.
fn first_true(mut lo: u64, mut hi: u64, ok: impl Fn(u64) -> bool) -> u64 {
    while lo < hi {
        let mid = lo + (hi - lo) / 2;
        if ok(mid) {
            hi = mid; // mid cevap olabilir, tut
        } else {
            lo = mid + 1;
        }
    }
    lo
}

// Verilen kapasiteyle, sırayı bozmadan kaç gün sürer? O(n)
fn days_needed(weights: &[u64], capacity: u64) -> usize {
    let (mut days, mut load) = (1, 0);
    for &w in weights {
        if load + w > capacity {
            days += 1; // sığmadı: yeni gün
            load = 0;
        }
        load += w;
    }
    days
}

// days günde taşıyan en küçük kapasite; paket yoksa None. O(n log toplam)
fn min_capacity(weights: &[u64], days: usize) -> Option<u64> {
    let heaviest = *weights.iter().max()?;
    Some(first_true(heaviest, weights.iter().sum(), |c| days_needed(weights, c) <= days))
}

// Sıralı konumlara count istasyon: aralarındaki en küçük mesafe en fazla kaç olabilir?
fn max_min_distance(sorted: &[u64], count: usize) -> u64 {
    let fits = |d: u64| {
        let (mut placed, mut last) = (1, sorted[0]);
        for &x in sorted {
            if x - last >= d {
                placed += 1;
                last = x;
            }
        }
        placed >= count
    };
    // "Son evet", "ilk hayır"ın bir eksiğidir.
    let span = sorted[sorted.len() - 1] - sorted[0];
    first_true(1, span + 1, |d| !fits(d)) - 1
}

// x'in karekökünün tam kısmı.
fn int_sqrt(x: u64) -> u64 {
    // checked_mul taşarsa r² kesinlikle x'ten büyüktür.
    first_true(0, x + 1, |r| r.checked_mul(r).is_none_or(|sq| sq > x)) - 1
}

// --- deneme ---
fn main() {
    let weights = [3, 2, 2, 4, 1, 4];
    let days: Vec<usize> = [4, 5, 6, 8, 9].into_iter().map(|c| days_needed(&weights, c)).collect();
    assert_eq!(days, vec![5, 4, 3, 3, 2]); // dersteki tablo
    assert_eq!(min_capacity(&weights, 3), Some(6));
    assert_eq!(min_capacity(&weights, 4), Some(5));
    assert_eq!(min_capacity(&weights, 1), Some(16));
    assert_eq!(min_capacity(&weights, 6), Some(4));
    assert_eq!(min_capacity(&[], 3), None);

    assert_eq!(max_min_distance(&[1, 2, 4, 8, 9], 3), 3); // 1, 4, 8
    assert_eq!(max_min_distance(&[1, 100], 2), 99);

    assert_eq!([0, 1, 8, 9, 1_000_000].map(int_sqrt), [0, 1, 2, 3, 1000]);
    assert_eq!(int_sqrt(1_000_000_000_000_000_000), 1_000_000_000);
    println!("tamam");
}
