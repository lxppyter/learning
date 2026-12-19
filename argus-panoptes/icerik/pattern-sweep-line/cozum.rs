// (en çok kaç kişi, ne zaman başladı). Kimse yoksa (0, 0). O(n log n)
fn busiest(visits: &[(i32, i32)]) -> (i32, i32) {
    let mut events: Vec<(i32, i32)> =
        visits.iter().flat_map(|&(enter, leave)| [(enter, 1), (leave, -1)]).collect();
    events.sort(); // aynı anda önce çıkışlar (−1)

    let (mut inside, mut best) = (0, (0, 0));
    for (time, change) in events {
        inside += change;
        if inside > best.0 {
            best = (inside, time);
        }
    }
    best
}

// Her (from, to, amount) için aralığın tamamına (uçlar dahil) ekler. O(n + aralık sayısı)
fn apply_ranges(n: usize, ranges: &[(usize, usize, i32)]) -> Vec<i32> {
    let mut change = vec![0; n + 1];
    for &(from, to, amount) in ranges {
        change[from] += amount;
        change[to + 1] -= amount; // aralık bitti
    }
    for i in 1..n {
        change[i] += change[i - 1];
    }
    change.truncate(n);
    change
}

// --- deneme ---
fn main() {
    assert_eq!(busiest(&[(9, 12), (10, 11), (11, 14), (11, 12), (13, 15)]), (3, 11));
    assert_eq!(busiest(&[(10, 11), (11, 12)]), (1, 10)); // biri çıkarken diğeri giriyor
    assert_eq!(busiest(&[]), (0, 0));

    assert_eq!(apply_ranges(6, &[(0, 2, 10), (1, 4, 5), (3, 5, 2)]), vec![10, 15, 15, 7, 7, 2]);
    assert_eq!(apply_ranges(3, &[]), vec![0, 0, 0]);
    println!("tamam");
}
