use std::cmp::Reverse;
use std::collections::BinaryHeap;

// Array tabanlı min-heap. i'nin child'ları 2i+1 ve 2i+2, parent'ı (i-1)/2.
struct MinHeap {
    a: Vec<i32>,
}

impl MinHeap {
    // Verilen listeden O(n)'de heap kurar (heapify).
    fn from(items: &[i32]) -> Self {
        let mut h = MinHeap { a: items.to_vec() };
        for i in (0..h.a.len() / 2).rev() {
            h.sift_down(i);
        }
        h
    }

    fn len(&self) -> usize {
        self.a.len()
    }

    // O(log n): sona koy, parent'ından küçük olduğu sürece yukarı kaydır.
    fn push(&mut self, x: i32) {
        self.a.push(x);
        let mut i = self.a.len() - 1;
        while i > 0 {
            let p = (i - 1) / 2;
            if self.a[p] <= self.a[i] {
                break;
            }
            self.a.swap(p, i);
            i = p;
        }
    }

    // O(log n): root'u al, son elemanı root'a taşı, aşağı kaydır.
    fn pop(&mut self) -> Option<i32> {
        if self.a.is_empty() {
            return None;
        }
        let top = self.a.swap_remove(0); // son eleman 0'a geçer
        if !self.a.is_empty() {
            self.sift_down(0);
        }
        Some(top)
    }

    // Child'larının küçüğünden büyük olduğu sürece onunla yer değiştir.
    fn sift_down(&mut self, mut i: usize) {
        let n = self.a.len();
        loop {
            let (l, r) = (2 * i + 1, 2 * i + 2);
            let mut smallest = i;
            if l < n && self.a[l] < self.a[smallest] {
                smallest = l;
            }
            if r < n && self.a[r] < self.a[smallest] {
                smallest = r;
            }
            if smallest == i {
                return;
            }
            self.a.swap(i, smallest);
            i = smallest;
        }
    }
}

// En büyük k sayı: k boyutlu min-heap, O(n log k).
// BinaryHeap max-heap'tir; Reverse ile sararak min-heap gibi kullanıyoruz.
fn top_k(nums: &[i32], k: usize) -> Vec<i32> {
    let mut h = BinaryHeap::new();
    for &x in nums {
        h.push(Reverse(x));
        if h.len() > k {
            h.pop();
        }
    }
    let mut out: Vec<i32> = h.into_iter().map(|Reverse(x)| x).collect();
    out.sort_unstable_by(|a, b| b.cmp(a));
    out
}

// --- deneme ---
fn main() {
    let mut h = MinHeap::from(&[]);
    for x in [5, 3, 8, 1] {
        h.push(x);
    }
    assert_eq!(h.a, vec![1, 3, 8, 5]); // dersteki soru

    let mut built = MinHeap::from(&[9, 4, 7, 1, 8, 2, 6]);
    let drained: Vec<i32> = std::iter::from_fn(|| built.pop()).collect();
    assert_eq!(drained, vec![1, 2, 4, 6, 7, 8, 9]);
    assert_eq!(built.len(), 0);

    assert_eq!(top_k(&[3, 1, 9, 4, 7, 2, 8], 3), vec![9, 8, 7]);
    println!("tamam");
}
