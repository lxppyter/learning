type Interval = (i32, i32); // (başlangıç, bitiş)

// Uç uca değenler de birleşir. O(n log n)
fn merge(intervals: &[Interval]) -> Vec<Interval> {
    let mut sorted = intervals.to_vec(); // girdiyi bozma
    sorted.sort_unstable();
    let mut out: Vec<Interval> = Vec::new();
    for (start, end) in sorted {
        match out.last_mut() {
            Some(last) if start <= last.1 => last.1 = last.1.max(end), // içteki interval kısaltmasın
            _ => out.push((start, end)),
        }
    }
    out
}

// Sıralı ve çakışmayan listeye ekleme. O(n)
fn insert(sorted: &[Interval], new: Interval) -> Vec<Interval> {
    let first = sorted.partition_point(|x| x.1 < new.0); // yeniden önce bitenler
    let last = sorted.partition_point(|x| x.0 <= new.1); // yeniden sonra başlayanlar
    let joined = sorted[first..last].iter().fold(new, |(s, e), x| (s.min(x.0), e.max(x.1)));
    [&sorted[..first], &[joined], &sorted[last..]].concat()
}

// Aynı anda en fazla kaç interval açık? (kaç oda gerekir) O(n log n)
fn max_overlap(intervals: &[Interval]) -> i32 {
    // -1, +1'den küçük olduğu için aynı saatte önce bitişler işlenir.
    let mut events: Vec<(i32, i32)> = intervals.iter().flat_map(|&(s, e)| [(s, 1), (e, -1)]).collect();
    events.sort_unstable();
    let (mut active, mut best) = (0, 0);
    for (_, change) in events {
        active += change;
        best = best.max(active);
    }
    best
}

// --- deneme ---
fn main() {
    let meetings = [(9, 10), (13, 15), (9, 11), (14, 16)];
    assert_eq!(merge(&meetings), vec![(9, 11), (13, 16)]);
    assert_eq!(merge(&[(1, 4), (2, 3), (5, 7), (6, 8), (8, 9)]), vec![(1, 4), (5, 9)]);
    assert!(merge(&[]).is_empty());

    let list = [(1, 2), (3, 5), (6, 7), (8, 10), (12, 16)];
    assert_eq!(insert(&list, (4, 8)), vec![(1, 2), (3, 10), (12, 16)]);
    assert_eq!(insert(&[], (4, 8)), vec![(4, 8)]);
    assert_eq!(insert(&[(5, 6)], (1, 2)), vec![(1, 2), (5, 6)]);

    assert_eq!(max_overlap(&meetings), 2);
    assert_eq!(max_overlap(&[(9, 10), (10, 11)]), 1); // oda boşaldı
    assert_eq!(max_overlap(&[]), 0);
    println!("tamam");
}
