use std::cmp::Reverse;
use std::collections::{BinaryHeap, HashMap};

// En büyük k eleman, büyükten küçüğe. O(n log k) süre, O(k) alan
fn top_k<T: Ord>(items: impl IntoIterator<Item = T>, k: usize) -> Vec<T> {
    // Reverse ile min-heap: root en zayıf finalist.
    let mut heap = BinaryHeap::with_capacity(k);
    for x in items {
        if heap.len() < k {
            heap.push(Reverse(x));
        } else if let Some(mut weakest) = heap.peek_mut() {
            if x > weakest.0 {
                *weakest = Reverse(x); // peek_mut bırakılınca yerine iner
            }
        }
    }
    heap.into_sorted_vec().into_iter().map(|r| r.0).collect()
}

fn count<'a>(items: &[&'a str]) -> HashMap<&'a str, usize> {
    let mut counts = HashMap::new();
    for &x in items {
        *counts.entry(x).or_insert(0) += 1;
    }
    counts
}

// En sık geçen k eleman.
fn top_frequent<'a>(items: &[&'a str], k: usize) -> Vec<&'a str> {
    top_k(count(items).into_iter().map(|(x, n)| (n, x)), k).into_iter().map(|(_, x)| x).collect()
}

// Aynı soru bucket'larla, O(n): buckets[s] = s kez geçenler.
fn top_frequent_buckets<'a>(items: &[&'a str], k: usize) -> Vec<&'a str> {
    let mut buckets = vec![Vec::new(); items.len() + 1];
    for (x, n) in count(items) {
        buckets[n].push(x);
    }
    buckets.into_iter().rev().flatten().take(k).collect()
}

// Merkeze en yakın k nokta: Reverse ile "en küçük uzaklık", "en büyük" olur.
fn closest(points: &[(i32, i32)], k: usize) -> Vec<(i32, i32)> {
    let scored = points.iter().map(|&(x, y)| (Reverse(x * x + y * y), (x, y))); // karekök gerekmez
    top_k(scored, k).into_iter().map(|(_, p)| p).collect()
}

// --- deneme ---
fn main() {
    assert_eq!(top_k([5, 1, 9, 3, 7, 6], 3), vec![9, 7, 6]);
    assert_eq!(top_k([2, 1], 5), vec![2, 1]);
    assert_eq!(top_k([1], 0), vec![]);

    let songs = ["a", "b", "a", "c", "b", "a", "d"];
    assert_eq!(top_frequent(&songs, 2), vec!["a", "b"]);
    assert_eq!(top_frequent_buckets(&songs, 2), vec!["a", "b"]);

    assert_eq!(closest(&[(1, 3), (-2, 2), (5, 0), (0, 1)], 2), vec![(0, 1), (-2, 2)]);

    let many = (0..100_003u64).map(|i| i * 7919 % 100_003); // iterator: veri bellekte durmuyor
    assert_eq!(top_k(many, 3), vec![100_002, 100_001, 100_000]);
    println!("tamam");
}
