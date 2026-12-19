use std::collections::{HashMap, VecDeque};

// Boyu k olan pencerelerin en büyük toplamı. O(n)
fn max_sum(a: &[i32], k: usize) -> Option<i32> {
    if k == 0 || k > a.len() {
        return None;
    }
    let mut sum: i32 = a[..k].iter().sum();
    let mut best = sum;
    for i in k..a.len() {
        sum += a[i] - a[i - k]; // gireni ekle, çıkanı çıkar
        best = best.max(sum);
    }
    Some(best)
}

// Tekrar eden harf içermeyen en uzun parçanın boyu. O(n)
fn longest_unique(s: &str) -> usize {
    let mut next = HashMap::new(); // harf -> son görüldüğü yerin bir sağı
    let (mut left, mut best) = (0, 0);
    for (right, ch) in s.chars().enumerate() {
        if let Some(after) = next.insert(ch, right + 1) {
            left = left.max(after); // sol uç geri gitmez
        }
        best = best.max(right - left + 1);
    }
    best
}

// Pozitif sayılarda toplamı en az target olan en kısa parça. O(n)
fn shortest_at_least(a: &[u32], target: u32) -> Option<usize> {
    let (mut best, mut sum, mut left) = (None, 0, 0);
    for right in 0..a.len() {
        sum += a[right];
        while sum >= target {
            let len = right - left + 1; // küçültmeden önce kaydet
            best = Some(best.map_or(len, |b: usize| b.min(len)));
            sum -= a[left];
            left += 1;
        }
    }
    best
}

// Her pencerenin en büyüğü: değerleri azalan sırada tutan index kuyruğu. O(n)
fn window_max(a: &[i32], k: usize) -> Vec<i32> {
    let (mut q, mut out) = (VecDeque::new(), Vec::new());
    for (i, &x) in a.iter().enumerate() {
        while q.back().is_some_and(|&j: &usize| a[j] <= x) {
            q.pop_back(); // artık en büyük olamaz
        }
        q.push_back(i);
        if q[0] + k <= i {
            q.pop_front(); // pencereden çıktı
        }
        if i + 1 >= k {
            out.push(a[q[0]]);
        }
    }
    out
}

// --- deneme ---
fn main() {
    assert_eq!(max_sum(&[2, 1, 5, 1, 3, 2], 3), Some(9));
    assert_eq!(max_sum(&[1, 2], 3), None);

    assert_eq!(longest_unique("abcab"), 3);
    assert_eq!(longest_unique("abba"), 2); // sol uç geri gitmemeli
    assert_eq!(longest_unique(""), 0);
    assert_eq!(longest_unique("aaaa"), 1);

    assert_eq!(shortest_at_least(&[2, 3, 1, 2, 4, 3], 7), Some(2));
    assert_eq!(shortest_at_least(&[1, 1, 1], 10), None);

    assert_eq!(window_max(&[1, 3, -1, -3, 5, 3, 6, 7], 3), vec![3, 3, 5, 5, 6, 7]);
    assert_eq!(window_max(&[9, 8, 7], 1), vec![9, 8, 7]);
    println!("tamam");
}
