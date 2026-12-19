use std::cmp::Ordering;

// Küçük bir rastgele sayı üreteci; gerçek projede rand paketi kullanılır.
fn random(seed: &mut u64, n: usize) -> usize {
    *seed = *seed * 48271 % 2147483647;
    *seed as usize % n
}

// Sıralansaydı index k'da duracak eleman. Verilen listeyi değiştirmez. Ortalama O(n)
fn quickselect(input: &[i32], k: usize) -> i32 {
    let mut nums = input.to_vec();
    let mut seed = 7;
    let (mut lo, mut hi) = (0, nums.len() - 1);
    loop {
        let pivot = nums[lo + random(&mut seed, hi - lo + 1)];
        // Üçe ayır: [lo, lt) küçükler, [lt, gt] eşitler, (gt, hi] büyükler
        let (mut lt, mut gt, mut i) = (lo, hi, lo);
        while i <= gt {
            match nums[i].cmp(&pivot) {
                Ordering::Less => {
                    nums.swap(i, lt);
                    lt += 1;
                    i += 1;
                }
                Ordering::Greater => {
                    nums.swap(i, gt);
                    gt -= 1; // i ilerlemez: sağdan gelene daha bakılmadı
                }
                Ordering::Equal => i += 1,
            }
        }
        if k < lt {
            hi = lt - 1;
        } else if k > gt {
            lo = gt + 1;
        } else {
            return pivot;
        }
    }
}

fn kth_largest(nums: &[i32], k: usize) -> i32 {
    quickselect(nums, nums.len() - k)
}

// p: 1–100. Değerlerin en az yüzde p'si bu sayıdan küçük ya da ona eşit.
fn percentile(nums: &[i32], p: usize) -> i32 {
    quickselect(nums, (nums.len() * p).div_ceil(100) - 1)
}

// --- deneme ---
fn main() {
    let times = [7, 2, 9, 4, 3, 8];
    assert_eq!(quickselect(&times, 2), 4);
    assert_eq!(kth_largest(&times, 1), 9);
    assert_eq!(quickselect(&[5, 5, 5, 5], 3), 5);
    assert_eq!(quickselect(&[1], 0), 1);

    let latencies: Vec<i32> = (0..1000).map(|i| i * 7 % 1000 + 1).collect(); // karışık 1…1000
    assert_eq!(percentile(&latencies, 95), 950);
    let mut sorted = latencies.clone();
    sorted.sort();
    for k in (0..1000).step_by(37) {
        assert_eq!(quickselect(&latencies, k), sorted[k]);
    }
    println!("tamam");
}
