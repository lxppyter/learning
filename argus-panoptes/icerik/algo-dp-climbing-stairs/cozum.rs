use std::collections::HashMap;

// Yukarıdan aşağı: her cevabı bir kez hesapla, sakla. O(n) süre, O(n) alan
fn climb_memo(n: u64, memo: &mut HashMap<u64, u64>) -> u64 {
    if n <= 1 {
        return 1;
    }
    if let Some(&ways) = memo.get(&n) {
        return ways;
    }
    let ways = climb_memo(n - 1, memo) + climb_memo(n - 2, memo);
    memo.insert(n, ways);
    ways
}

// Aşağıdan yukarı: yalnızca son iki değer. O(n) süre, O(1) alan
fn climb(n: u64) -> u64 {
    let (mut prev, mut cur) = (1, 1); // f(0), f(1)
    for _ in 2..=n {
        (prev, cur) = (cur, prev + cur);
    }
    cur
}

// amount'u ödemek için en az para sayısı; ödenemiyorsa None. O(amount · para türü)
fn min_coins(coins: &[usize], amount: usize) -> Option<u32> {
    let mut f: Vec<Option<u32>> = vec![None; amount + 1]; // None: ulaşılamaz
    f[0] = Some(0);
    for x in 1..=amount {
        f[x] = coins.iter().filter(|&&c| c <= x).filter_map(|&c| f[x - c]).min().map(|best| best + 1);
    }
    f[amount]
}

// --- deneme ---
fn main() {
    assert_eq!((1..=5).map(climb).collect::<Vec<_>>(), vec![1, 2, 3, 5, 8]);
    for n in 0..=40 {
        assert_eq!(climb_memo(n, &mut HashMap::new()), climb(n));
    }
    assert_eq!(climb(50), 20_365_011_074);

    assert_eq!(min_coins(&[1, 5, 6], 10), Some(2)); // açgözlü yöntem 5 derdi
    assert_eq!(min_coins(&[1, 5, 6], 0), Some(0));
    assert_eq!(min_coins(&[5], 3), None);
    assert_eq!(min_coins(&[2, 5], 11), Some(4)); // 5 + 2 + 2 + 2
    println!("tamam");
}
