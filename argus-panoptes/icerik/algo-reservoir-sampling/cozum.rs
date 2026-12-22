use std::collections::HashMap;

// Standart kütüphanede rastgele sayı yok; küçük bir üretici (xorshift64)
struct Rng(u64);

impl Rng {
    // 0 ile n - 1 arasında rastgele bir tam sayı
    fn below(&mut self, n: usize) -> usize {
        self.0 ^= self.0 << 13;
        self.0 ^= self.0 >> 7;
        self.0 ^= self.0 << 17;
        (self.0 % n as u64) as usize
    }
}

// Uzunluğu bilinmeyen akıştan eşit şansla k eleman. O(n), bellek O(k)
fn sample<T>(stream: impl IntoIterator<Item = T>, k: usize, rng: &mut Rng) -> Vec<T> {
    let mut chosen = Vec::new();
    for (before, item) in stream.into_iter().enumerate() {
        if chosen.len() < k {
            chosen.push(item); // yer var
            continue;
        }
        let spot = rng.below(before + 1);
        if spot < k {
            chosen[spot] = item; // k / (şimdiye kadar gelen) ihtimalle girer
        }
    }
    chosen
}

// Fisher-Yates: listeyi yerinde karıştırır. O(n)
fn shuffle<T>(list: &mut [T], rng: &mut Rng) {
    for i in (1..list.len()).rev() {
        list.swap(i, rng.below(i + 1)); // henüz yerleşmeyenlerden biri
    }
}

// --- deneme ---
fn main() {
    let mut rng = Rng(2_463_534_242);
    assert_eq!(sample([1, 2], 5, &mut rng), [1, 2]); // akış kısa: hepsi
    assert!(sample(Vec::<i32>::new(), 3, &mut rng).is_empty());

    // 5 elemandan 2'si: her biri denemelerin 2/5'inde seçilmeli
    let mut picked = [0i32; 5];
    for _ in 0..50_000 {
        for x in sample(0..5usize, 2, &mut rng) {
            picked[x] += 1;
        }
    }
    assert!(picked.iter().all(|times| (times - 20_000).abs() < 1_000));

    // 3 elemanın 6 sıralaması eşit sıklıkta çıkmalı
    let mut orders: HashMap<[char; 3], i32> = HashMap::new();
    for _ in 0..60_000 {
        let mut letters = ['a', 'b', 'c'];
        shuffle(&mut letters, &mut rng);
        *orders.entry(letters).or_default() += 1;
    }
    assert_eq!(orders.len(), 6);
    assert!(orders.values().all(|times| (times - 10_000).abs() < 900));
    println!("tamam");
}
