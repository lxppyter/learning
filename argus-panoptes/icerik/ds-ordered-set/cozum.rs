use std::collections::{BTreeMap, BTreeSet};

// Çakışmayan [start, end) rezervasyonları: başlangıç → bitiş. Her işlem O(log n)
#[derive(Default)]
struct Calendar {
    ends: BTreeMap<i32, i32>,
}

impl Calendar {
    fn book(&mut self, start: i32, end: i32) -> bool {
        // Bitişimden önce başlayanların sonuncusu: o bile start'tan önce bitmişse çakışma yok.
        let before = self.ends.range(..end).next_back();
        if before.is_some_and(|(_, &their_end)| their_end > start) {
            return false;
        }
        self.ends.insert(start, end);
        true
    }
}

// Kümede x'e en yakın değer; eşit uzaklıkta küçük olan. O(log n)
fn nearest(set: &BTreeSet<i32>, x: i32) -> Option<i32> {
    let before = set.range(..=x).next_back(); // floor
    let after = set.range(x..).next(); // ceiling
    before.into_iter().chain(after).copied().min_by_key(|v| (v - x).abs())
}

// --- deneme ---
fn main() {
    let mut calendar = Calendar::default();
    assert!(calendar.book(13, 14));
    assert!(calendar.book(9, 11));
    assert!(calendar.book(17, 18));
    assert!(calendar.book(14, 16)); // önceki tam 14'te bitiyor
    assert!(!calendar.book(10, 12)); // önceki 11'de bitiyor
    assert!(!calendar.book(16, 18)); // sonraki 17'de başlıyor
    assert!(!calendar.book(9, 10)); // aynı anda başlıyor
    assert!(calendar.book(16, 17)); // araya tam oturuyor

    let set = BTreeSet::from([3, 8, 15]);
    assert_eq!(nearest(&set, 10), Some(8));
    assert_eq!(nearest(&set, 13), Some(15));
    assert_eq!(nearest(&BTreeSet::from([3, 9]), 6), Some(3)); // eşit uzaklık: küçük olan
    assert_eq!(nearest(&set, 1), Some(3));
    assert_eq!(nearest(&set, 99), Some(15));
    assert_eq!(nearest(&BTreeSet::new(), 5), None);
    println!("tamam");
}
