// Standart kütüphanede rastgele sayı yok; pivot için küçük bir xorshift yeter.
struct Rng(u64);

impl Rng {
    fn below(&mut self, n: usize) -> usize {
        self.0 ^= self.0 << 13;
        self.0 ^= self.0 >> 7;
        self.0 ^= self.0 << 17;
        (self.0 % n as u64) as usize
    }
}

// Üçe ayırma: a[..lt] küçük, a[lt..gt] eşit, a[gt..] büyük. O(n)
fn partition(a: &mut [i32], rng: &mut Rng) -> (usize, usize) {
    let pivot = a[rng.below(a.len())]; // rastgele pivot: sıralı girdi sorun olmaz
    let (mut lt, mut i, mut gt) = (0, 0, a.len());
    while i < gt {
        if a[i] < pivot {
            a.swap(lt, i);
            lt += 1;
            i += 1;
        } else if a[i] > pivot {
            gt -= 1; // i ilerlemez: gelen elemana bakılmadı
            a.swap(i, gt);
        } else {
            i += 1;
        }
    }
    (lt, gt)
}

// Yerinde sıralar. Ortalama O(n log n).
fn quick_sort(mut a: &mut [i32], rng: &mut Rng) {
    while a.len() > 1 {
        let (lt, gt) = partition(a, rng);
        let (rest, right) = a.split_at_mut(gt);
        let left = &mut rest[..lt];
        // Küçük tarafa recursive in, büyüğüne döngüyle devam et: derinlik O(log n).
        if left.len() < right.len() {
            quick_sort(left, rng);
            a = right;
        } else {
            quick_sort(right, rng);
            a = left;
        }
    }
}

// k'ıncı en küçük eleman (k = 0 en küçük). Ortalama O(n).
fn quick_select(items: &[i32], k: usize, rng: &mut Rng) -> Option<i32> {
    if k >= items.len() {
        return None;
    }
    let mut a = items.to_vec();
    let (mut lo, mut hi) = (0, a.len());
    loop {
        let (lt, gt) = partition(&mut a[lo..hi], rng);
        if k < lo + lt {
            hi = lo + lt;
        } else if k >= lo + gt {
            lo += gt;
        } else {
            return Some(a[k]); // k eşitlerin arasında
        }
    }
}

// --- deneme ---
fn main() {
    let mut rng = Rng(88172645463325252);
    let mut a = [7, 2, 9, 4, 5];
    quick_sort(&mut a, &mut rng);
    assert_eq!(a, [2, 4, 5, 7, 9]);
    quick_sort(&mut [], &mut rng);

    let n = 50_000;
    let inputs: [Vec<i32>; 4] = [
        (0..n).collect(),
        (0..n).rev().collect(),
        (0..n).map(|i| (i as i64 * 7919 % n as i64) as i32).collect(),
        vec![7; n as usize],
    ];
    for mut data in inputs {
        let mut want = data.clone();
        want.sort();
        quick_sort(&mut data, &mut rng); // sıralı, ters ve eşit elemanlı girdi de hızlı
        assert_eq!(data, want);
    }

    assert_eq!(quick_select(&[7, 2, 9, 4, 5], 0, &mut rng), Some(2));
    assert_eq!(quick_select(&[7, 2, 9, 4, 5], 2, &mut rng), Some(5)); // ortanca
    assert_eq!(quick_select(&[3, 3, 3, 1], 1, &mut rng), Some(3));
    assert_eq!(quick_select(&[1], 1, &mut rng), None);
    println!("tamam");
}
