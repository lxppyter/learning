type Interval = (i32, i32); // (başlangıç, bitiş)

// Çakışmayan en çok etkinlik: en erken biteni al. O(n log n)
fn select_activities(items: &[Interval]) -> Vec<Interval> {
    let mut sorted = items.to_vec();
    sorted.sort_by_key(|x| x.1);
    let mut out: Vec<Interval> = Vec::new();
    for x in sorted {
        if out.last().is_none_or(|last| x.0 >= last.1) {
            out.push(x); // uç uca değenler çakışmaz
        }
    }
    out
}

// Bütün seçenekleri dener. Yavaş (O(2ⁿ)) ama kesin doğru: greedy'yi sınamak için.
fn brute_force(items: &[Interval]) -> usize {
    let Some((&(s, e), rest)) = items.split_first() else { return 0 };
    let compatible: Vec<Interval> = rest.iter().copied().filter(|x| x.0 >= e || x.1 <= s).collect();
    brute_force(rest).max(1 + brute_force(&compatible))
}

// a[i]: i'den en fazla kaç adım atlanabilir. Sona ulaşılır mı? O(n)
fn can_reach_end(a: &[usize]) -> bool {
    let mut farthest = 0;
    for (i, &jump) in a.iter().enumerate() {
        if i > farthest {
            return false; // buraya hiç gelinemedi
        }
        farthest = farthest.max(i + jump);
    }
    true
}

// En az isteyen çocuğa yeten en küçük kurabiye.
fn content_children(needs: &[i32], cookies: &[i32]) -> usize {
    let (mut wanted, mut sizes) = (needs.to_vec(), cookies.to_vec());
    wanted.sort();
    sizes.sort();
    let mut fed = 0;
    for c in sizes {
        if wanted.get(fed).is_some_and(|&w| c >= w) {
            fed += 1;
        }
    }
    fed
}

// --- deneme ---
fn main() {
    let day = [(9, 11), (9, 10), (11, 13), (10, 12), (13, 17), (12, 14)];
    assert_eq!(select_activities(&day), vec![(9, 10), (10, 12), (12, 14)]);
    assert_eq!(select_activities(&[(9, 18), (10, 11), (12, 13)]).len(), 2);
    assert_eq!(select_activities(&[(9, 12), (11, 13), (12, 15)]).len(), 2);

    // 300 küçük rastgele günde greedy, brute force ile aynı sonucu vermeli.
    let mut seed: u32 = 2463534242;
    let mut below = |n: u32| {
        seed ^= seed << 13;
        seed ^= seed >> 17;
        seed ^= seed << 5;
        (seed % n) as i32
    };
    for _ in 0..300 {
        let items: Vec<Interval> = (0..8)
            .map(|_| {
                let start = below(12);
                (start, start + 1 + below(5))
            })
            .collect();
        assert_eq!(select_activities(&items).len(), brute_force(&items));
    }

    assert!(can_reach_end(&[2, 3, 1, 1, 4]) && can_reach_end(&[0]));
    assert!(!can_reach_end(&[3, 2, 1, 0, 4]));
    assert_eq!(content_children(&[1, 2, 5, 6, 7], &[1, 3, 4, 5, 8]), 4);
    println!("tamam");
}
