// En az sayıda jetonun kendisi; ödenemiyorsa None. O(tutar · jeton türü)
fn fewest_coins(coins: &[usize], amount: usize) -> Option<Vec<usize>> {
    let unreachable = amount + 1; // hiçbir cevap bu kadar büyük olamaz
    let mut f = vec![unreachable; amount + 1];
    let mut last = vec![0; amount + 1]; // son verilen jeton
    f[0] = 0;
    for x in 1..=amount {
        for &c in coins {
            if c <= x && f[x - c] + 1 < f[x] {
                f[x] = f[x - c] + 1;
                last[x] = c;
            }
        }
    }
    if f[amount] == unreachable {
        return None;
    }

    let (mut used, mut x) = (Vec::new(), amount);
    while x > 0 {
        used.push(last[x]);
        x -= last[x];
    }
    Some(used)
}

// Sıra önemsiz: 1+1+4 ile 4+1+1 aynı. Jetonlar dış döngüde.
fn count_combinations(coins: &[usize], amount: usize) -> u64 {
    let mut ways = vec![0; amount + 1];
    ways[0] = 1; // hiç jeton vermemek
    for &c in coins {
        for x in c..=amount {
            ways[x] += ways[x - c];
        }
    }
    ways[amount]
}

// Sıra önemli: 1+1+4 ile 4+1+1 farklı. Tutarlar dış döngüde.
fn count_sequences(coins: &[usize], amount: usize) -> u64 {
    let mut ways = vec![0; amount + 1];
    ways[0] = 1;
    for x in 1..=amount {
        ways[x] = coins.iter().filter(|&&c| c <= x).map(|&c| ways[x - c]).sum();
    }
    ways[amount]
}

// --- deneme ---
fn main() {
    assert_eq!(fewest_coins(&[1, 3, 4], 6), Some(vec![3, 3])); // en büyükten başlasaydık 3 jeton
    assert_eq!(fewest_coins(&[1, 3, 4], 0), Some(vec![]));
    assert_eq!(fewest_coins(&[5, 10], 12), None);

    assert_eq!(count_combinations(&[1, 3, 4], 6), 4);
    assert_eq!(count_combinations(&[1, 2, 5], 5), 4);
    assert_eq!(count_combinations(&[5, 10], 12), 0);
    assert_eq!(count_sequences(&[1, 3, 4], 6), 9);
    println!("tamam");
}
