use std::collections::HashMap;

// prefix[i] = ilk i elemanın toplamı; başta 0.
struct RangeSum(Vec<i64>);

impl RangeSum {
    fn new(a: &[i64]) -> Self {
        let mut p = vec![0];
        for x in a {
            p.push(p[p.len() - 1] + x);
        }
        RangeSum(p)
    }

    // [l, r): l dahil, r hariç. O(1)
    fn sum(&self, l: usize, r: usize) -> i64 {
        self.0[r] - self.0[l]
    }
}

// Toplamı k olan parça sayısı. O(n), negatif sayılarla da çalışır.
fn count_with_sum(a: &[i64], k: i64) -> usize {
    let mut seen = HashMap::from([(0, 1)]); // boş prefix: baştan başlayan parçalar için
    let (mut prefix, mut count) = (0, 0);
    for x in a {
        prefix += x;
        count += seen.get(&(prefix - k)).copied().unwrap_or(0); // önce ara
        *seen.entry(prefix).or_insert(0) += 1; // sonra ekle
    }
    count
}

// Difference array: her güncelleme O(1), sonda tek geçiş. [l, r) aralığına delta ekler.
fn apply_updates(n: usize, updates: &[(usize, usize, i64)]) -> Vec<i64> {
    let mut diff = vec![0; n + 1];
    for &(l, r, delta) in updates {
        diff[l] += delta;
        diff[r] -= delta;
    }
    for i in 1..n {
        diff[i] += diff[i - 1];
    }
    diff.truncate(n);
    diff
}

// İki boyutlu: dikdörtgen toplamı O(1). Alt ve sağ sınırlar hariç.
struct MatrixSum(Vec<Vec<i64>>);

impl MatrixSum {
    fn new(m: &[Vec<i64>]) -> Self {
        let cols = m.first().map_or(0, Vec::len);
        let mut p = vec![vec![0; cols + 1]; m.len() + 1];
        for (r, row) in m.iter().enumerate() {
            for (c, x) in row.iter().enumerate() {
                p[r + 1][c + 1] = x + p[r + 1][c] + p[r][c + 1] - p[r][c];
            }
        }
        MatrixSum(p)
    }

    fn sum(&self, top: usize, left: usize, bottom: usize, right: usize) -> i64 {
        let p = &self.0;
        p[bottom][right] - p[top][right] - p[bottom][left] + p[top][left]
    }
}

// --- deneme ---
fn main() {
    let s = RangeSum::new(&[3, 1, 4, 1, 5]);
    assert_eq!(s.sum(1, 4), 6); // dersteki örnek
    assert_eq!(s.sum(0, 5), 14);
    assert_eq!(s.sum(2, 2), 0);

    assert_eq!(count_with_sum(&[1, 2, 3, -3, 3], 3), 5); // dersteki tablo
    assert_eq!(count_with_sum(&[0, 0], 0), 3);
    assert_eq!(count_with_sum(&[], 0), 0);

    assert_eq!(apply_updates(5, &[(1, 4, 10), (2, 5, 5)]), vec![0, 10, 15, 15, 5]);

    let m = MatrixSum::new(&[vec![1, 2, 3], vec![4, 5, 6], vec![7, 8, 9]]);
    assert_eq!(m.sum(1, 1, 3, 3), 28); // 5 + 6 + 8 + 9
    assert_eq!(m.sum(0, 0, 3, 3), 45);
    println!("tamam");
}
