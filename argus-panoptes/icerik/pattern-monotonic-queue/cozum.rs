use std::collections::VecDeque;

// Kayan pencerenin en büyüğünü hep başta tutar. İşlemler ortalama O(1)
#[derive(Default)]
struct MaxQueue {
    items: VecDeque<(usize, i32)>, // (index, değer), değerler büyükten küçüğe
}

impl MaxQueue {
    fn push(&mut self, index: usize, value: i32) {
        while self.items.back().is_some_and(|&(_, last)| last <= value) {
            self.items.pop_back();
        }
        self.items.push_back((index, value));
    }

    fn expire(&mut self, left: usize) {
        while self.items[0].0 < left {
            self.items.pop_front();
        }
    }

    fn max(&self) -> i32 {
        self.items[0].1
    }
}

// Boyu k olan her pencerenin en büyüğü. O(n)
fn window_max(nums: &[i32], k: usize) -> Vec<i32> {
    let mut queue = MaxQueue::default();
    let mut out = Vec::new();
    for (i, &x) in nums.iter().enumerate() {
        queue.push(i, x);
        if i + 1 >= k {
            queue.expire(i + 1 - k);
            out.push(queue.max());
        }
    }
    out
}

// En büyüğü ile en küçüğünün farkı limit'i aşmayan en uzun parça. O(n)
fn longest_within(nums: &[i32], limit: i32) -> usize {
    let mut highs = MaxQueue::default();
    let mut lows = MaxQueue::default(); // eksi işaretli: en büyüğü, en küçük değerdir
    let (mut left, mut best) = (0, 0);
    for (right, &x) in nums.iter().enumerate() {
        highs.push(right, x);
        lows.push(right, -x);
        while highs.max() + lows.max() > limit {
            left += 1;
            highs.expire(left);
            lows.expire(left);
        }
        best = best.max(right - left + 1);
    }
    best
}

// --- deneme ---
fn main() {
    assert_eq!(window_max(&[4, 2, 5, 3, 1, 2], 3), vec![5, 5, 5, 3]);
    assert_eq!(window_max(&[4, 2, 5], 1), vec![4, 2, 5]);
    assert!(window_max(&[1, 2], 3).is_empty()); // pencere hiç dolmadı
    assert_eq!(longest_within(&[4, 2, 5, 3, 1, 2], 2), 3); // 3, 1, 2
    assert_eq!(longest_within(&[7, 7, 7], 0), 3);
    assert_eq!(longest_within(&[], 5), 0);

    let wave: Vec<i32> = (0..500).map(|i| i * 7919 % 211).collect();
    let slow: Vec<i32> = wave.windows(25).map(|w| *w.iter().max().unwrap()).collect();
    assert_eq!(window_max(&wave, 25), slow); // basit çözümle aynı
    println!("tamam");
}
