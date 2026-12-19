// Aşağıdan yukarı segment tree. combine birleşmeli bir işlem, identity etkisiz değeri.
struct SegmentTree {
    n: usize,
    t: Vec<i64>, // leaf'ler t[n .. 2n-1], i'nin child'ları 2i ve 2i+1
    combine: fn(i64, i64) -> i64,
    identity: i64,
}

impl SegmentTree {
    // O(n)
    fn new(items: &[i64], combine: fn(i64, i64) -> i64, identity: i64) -> Self {
        let n = items.len();
        let mut t = vec![identity; n];
        t.extend_from_slice(items);
        for i in (1..n).rev() {
            t[i] = combine(t[2 * i], t[2 * i + 1]);
        }
        SegmentTree { n, t, combine, identity }
    }

    // O(log n): leaf'i değiştir, root'a kadar yeniden hesapla.
    fn update(&mut self, i: usize, value: i64) {
        let mut p = i + self.n;
        self.t[p] = value;
        p /= 2;
        while p > 0 {
            self.t[p] = (self.combine)(self.t[2 * p], self.t[2 * p + 1]);
            p /= 2;
        }
    }

    // [l, r): l dahil, r hariç. O(log n)
    fn query(&self, l: usize, r: usize) -> i64 {
        let (mut left, mut right) = (self.identity, self.identity);
        let (mut a, mut b) = (l + self.n, r + self.n);
        while a < b {
            if a & 1 == 1 {
                left = (self.combine)(left, self.t[a]); // sağ child: tek başına al
                a += 1;
            }
            if b & 1 == 1 {
                b -= 1;
                right = (self.combine)(self.t[b], right);
            }
            a /= 2;
            b /= 2;
        }
        (self.combine)(left, right)
    }
}

// --- deneme ---
fn main() {
    let mut s = SegmentTree::new(&[2, 1, 5, 3], |a, b| a + b, 0);
    assert_eq!(s.query(0, 4), 11);
    assert_eq!(s.query(1, 4), 9); // dersteki tablo
    s.update(2, 10);
    assert_eq!(s.query(1, 4), 14);
    assert_eq!(s.query(2, 2), 0); // boş aralık

    let mut m = SegmentTree::new(&[4, 7, 2, 9, 5], |a, b| a.min(b), i64::MAX);
    assert_eq!(m.query(0, 2), 4);
    assert_eq!(m.query(1, 5), 2);
    m.update(2, 8);
    assert_eq!(m.query(1, 5), 5);

    // Düz taramayla karşılaştır: her uzunluk ve her aralık.
    for n in 1..=17usize {
        let a: Vec<i64> = (0..n as i64).map(|i| (i * 7919) % 31).collect();
        let t = SegmentTree::new(&a, |x, y| x + y, 0);
        for l in 0..=n {
            for r in l..=n {
                assert_eq!(t.query(l, r), a[l..r].iter().sum::<i64>());
            }
        }
    }
    println!("tamam");
}
