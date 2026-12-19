// En sağdaki 1 bitinin değeri. usize işaretsiz olduğu için -i yerine wrapping_neg.
fn lowbit(i: usize) -> usize {
    i & i.wrapping_neg()
}

// Toplam için Fenwick tree. Index'ler 1..n.
struct Fenwick {
    t: Vec<i64>,
}

impl Fenwick {
    // O(n): her yuva toplamını kendisini kapsayan bir sonraki yuvaya aktarır.
    fn new(items: &[i64]) -> Self {
        let mut t = vec![0];
        t.extend_from_slice(items);
        for i in 1..t.len() {
            let up = i + lowbit(i);
            if up < t.len() {
                t[up] += t[i];
            }
        }
        Fenwick { t }
    }

    // i'inci elemanı delta kadar artır. O(log n)
    fn add(&mut self, mut i: usize, delta: i64) {
        assert!(i >= 1, "index 1'den başlar"); // 0 sonsuz döngü olurdu
        while i < self.t.len() {
            self.t[i] += delta;
            i += lowbit(i);
        }
    }

    // İlk i elemanın toplamı. O(log n)
    fn prefix(&self, mut i: usize) -> i64 {
        let mut sum = 0;
        while i > 0 {
            sum += self.t[i];
            i -= lowbit(i);
        }
        sum
    }

    // l ve r dahil.
    fn range(&self, l: usize, r: usize) -> i64 {
        self.prefix(r) - self.prefix(l - 1)
    }
}

// Ters çift sayısı: i < j ama a[i] > a[j]. O(n log n)
fn count_inversions(a: &[i32]) -> i64 {
    let mut sorted = a.to_vec();
    sorted.sort_unstable();
    sorted.dedup();
    let mut seen = Fenwick::new(&vec![0; sorted.len()]);
    let mut count = 0;
    for (i, x) in a.iter().enumerate() {
        let r = sorted.binary_search(x).unwrap() + 1; // değerleri 1..k'ye sıkıştır
        count += i as i64 - seen.prefix(r); // x'ten büyük olanlar
        seen.add(r, 1);
    }
    count
}

// --- deneme ---
fn main() {
    assert_eq!(lowbit(12), 4);
    let mut f = Fenwick::new(&[2, 1, 5, 3, 4, 7, 6]);
    assert_eq!(f.prefix(7), 28);
    assert_eq!(f.range(3, 5), 12);
    f.add(5, 10);
    assert_eq!(f.range(3, 5), 22);
    assert_eq!(f.prefix(4), 11); // 5'ten öncekiler değişmedi

    assert_eq!(count_inversions(&[3, 1, 2]), 2);
    assert_eq!(count_inversions(&[1, 2, 3]), 0);
    assert_eq!(count_inversions(&[5, 4, 3, 2, 1]), 10);
    assert_eq!(count_inversions(&[2, 2, 1]), 2); // eşitler ters çift değil
    println!("tamam");
}
