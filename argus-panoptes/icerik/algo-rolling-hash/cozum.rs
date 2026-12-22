use std::collections::HashMap;

const BASE: u64 = 911_383;
const MOD: u64 = 67_108_859; // asal

// Uzunluğu m olan her parçanın hash'i. O(n)
fn hashes(text: &[u8], m: usize) -> Vec<u64> {
    if m > text.len() {
        return vec![];
    }
    let (mut hash, mut power) = (0, 1); // power: BASE^m
    for &ch in &text[..m] {
        hash = (hash * BASE + ch as u64) % MOD;
        power = power * BASE % MOD;
    }
    let mut out = vec![hash];
    for i in m..text.len() {
        let leaving = text[i - m] as u64 * power % MOD;
        hash = (hash * BASE + text[i] as u64 + MOD - leaving) % MOD;
        out.push(hash);
    }
    out
}

// word'ün metindeki ilk yeri. Ortalama O(n + m)
fn find(text: &str, word: &str) -> Option<usize> {
    let (text, word) = (text.as_bytes(), word.as_bytes());
    let target = hashes(word, word.len())[0];
    // Hash tutarsa harflere de bakılır
    hashes(text, word.len())
        .iter()
        .enumerate()
        .position(|(i, &h)| h == target && text[i..].starts_with(word))
}

// İki metnin, uzunluğu m olan ortak bir parçası
fn shared_piece<'a>(a: &str, b: &'a str, m: usize) -> Option<&'a str> {
    let mut starts: HashMap<u64, Vec<usize>> = HashMap::new();
    for (i, h) in hashes(a.as_bytes(), m).into_iter().enumerate() {
        starts.entry(h).or_default().push(i);
    }
    for (i, h) in hashes(b.as_bytes(), m).into_iter().enumerate() {
        let piece = &b[i..i + m];
        if starts.get(&h).is_some_and(|all| all.iter().any(|&s| a[s..].starts_with(piece))) {
            return Some(piece);
        }
    }
    None
}

// İki metnin (ASCII) en uzun ortak parçası. Ortalama O(n log n)
fn longest_shared<'a>(a: &str, b: &'a str) -> &'a str {
    let mut best = "";
    let (mut lo, mut hi) = (1, a.len().min(b.len()));
    while lo <= hi {
        let mid = (lo + hi) / 2;
        match shared_piece(a, b, mid) {
            Some(piece) => {
                best = piece;
                lo = mid + 1; // daha uzunu da olabilir
            }
            None => hi = mid - 1,
        }
    }
    best
}

// --- deneme ---
fn main() {
    assert_eq!(find("bir berber bir berbere", "berbere"), Some(15));
    assert_eq!(find("abab", "ba"), Some(1));
    assert_eq!(find("abc", "abcd"), None);
    assert_eq!(find("abc", ""), Some(0));

    assert_eq!(longest_shared("the red fox ran", "a red fox sat"), " red fox ");
    assert_eq!(longest_shared("abc", "xyz"), "");
    assert_eq!(longest_shared("", "abc"), "");

    let text: String = (0..300).map(|i| if i * i * 7 % 11 % 2 == 0 { 'a' } else { 'b' }).collect();
    for i in 0..=text.len() - 12 {
        let word = &text[i..i + 12];
        assert_eq!(find(&text, word), text.find(word)); // hazır aramayla aynı
    }
    println!("tamam");
}
