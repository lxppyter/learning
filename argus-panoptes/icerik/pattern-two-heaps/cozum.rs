use std::cmp::Reverse;
use std::collections::BinaryHeap;

#[derive(Default)]
struct MedianStream {
    low: BinaryHeap<i32>,           // küçük yarı, root'u en büyüğü
    high: BinaryHeap<Reverse<i32>>, // büyük yarı, root'u en küçüğü
}

impl MedianStream {
    // O(log n)
    fn add(&mut self, x: i32) {
        self.low.push(x);
        let biggest_low = self.low.pop().unwrap(); // az önce eklendi, boş olamaz
        self.high.push(Reverse(biggest_low)); // her küçük <= her büyük
        if self.high.len() > self.low.len() {
            let Reverse(smallest_high) = self.high.pop().unwrap();
            self.low.push(smallest_high); // boyut dengesi
        }
    }

    // O(1); henüz veri yoksa None.
    fn median(&self) -> Option<f64> {
        let low = f64::from(*self.low.peek()?);
        if self.low.len() > self.high.len() {
            return Some(low);
        }
        let Reverse(high) = self.high.peek()?;
        Some((low + f64::from(*high)) / 2.0)
    }
}

// --- deneme ---
fn main() {
    let mut m = MedianStream::default();
    assert_eq!(m.median(), None);
    let mut seen = Vec::new();
    for x in [5, 15, 1, 3] {
        m.add(x);
        seen.push(m.median().unwrap());
    }
    assert_eq!(seen, vec![5.0, 10.0, 5.0, 4.0]); // dersteki tablo

    // Her adımda sıralayarak bulunan median'la karşılaştır.
    let (mut s, mut sorted) = (MedianStream::default(), Vec::new());
    for i in 0..1000 {
        let x = i * 7919 % 101; // tekrarlar da var
        s.add(x);
        sorted.push(x);
        sorted.sort();
        let mid = sorted.len() / 2;
        let want = match sorted.len() % 2 {
            1 => f64::from(sorted[mid]),
            _ => f64::from(sorted[mid - 1] + sorted[mid]) / 2.0,
        };
        assert_eq!(s.median(), Some(want));
    }
    println!("tamam");
}
