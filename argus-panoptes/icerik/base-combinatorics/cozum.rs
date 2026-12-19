// n seçenekten k tanesi, sıra önemsiz. O(k)
fn choose(n: u64, k: u64) -> u64 {
    if k > n {
        return 0;
    }
    (1..=k.min(n - k)).fold(1, |result, i| result * (n - i + 1) / i) // bölme hep tam çıkar
}

const MOD: u64 = 1_000_000_007;

fn power(mut base: u64, mut exp: u64) -> u64 {
    let mut result = 1;
    while exp > 0 {
        if exp & 1 == 1 {
            result = result * base % MOD;
        }
        base = base * base % MOD;
        exp >>= 1;
    }
    result
}

// C(n, k) mod 1.000.000.007: bölmek yerine tersiyle çarpar. n < MOD olmalı. O(k)
fn choose_mod(n: u64, k: u64) -> u64 {
    if k > n {
        return 0;
    }
    let (mut top, mut bottom) = (1, 1);
    for i in 1..=k.min(n - k) {
        top = top * (n - i + 1) % MOD;
        bottom = bottom * i % MOD;
    }
    top * power(bottom, MOD - 2) % MOD
}

// Listeyi bir sonraki sıralamaya çevirir; son sıralamadaysa false döner. O(n)
fn next_permutation(nums: &mut [i32]) -> bool {
    // Düşüşün bozulduğu yer
    let Some(i) = nums.windows(2).rposition(|w| w[0] < w[1]) else { return false };
    // Sağdaki, nums[i]'den büyük en küçük
    let j = nums.iter().rposition(|&x| x > nums[i]).unwrap();
    nums.swap(i, j);
    nums[i + 1..].reverse();
    true
}

// --- deneme ---
fn main() {
    assert_eq!(choose(10, 3), 120);
    assert_eq!(choose(34, 17), 2333606220); // 32 bit'e sığmaz
    assert_eq!(choose(5, 0), 1);
    assert_eq!(choose(3, 5), 0);
    assert_eq!(choose_mod(10, 3), 120);
    assert_eq!(choose_mod(1000, 500), 159835829);

    let mut order = [1, 3, 5, 4, 2];
    assert!(next_permutation(&mut order));
    assert_eq!(order, [1, 4, 2, 3, 5]);
    assert!(!next_permutation(&mut [3, 2, 1]));
    let (mut digits, mut count) = ([1, 2, 3, 4, 5], 1);
    while next_permutation(&mut digits) {
        count += 1;
    }
    assert_eq!(count, 120); // 5!
    println!("tamam");
}
