use std::collections::HashMap;

// Aynı harfler, aynı sayıda mı? O(n)
fn is_anagram(a: &str, b: &str) -> bool {
    let mut counts: HashMap<char, i32> = HashMap::new();
    for ch in a.chars() {
        *counts.entry(ch).or_default() += 1;
    }
    for ch in b.chars() {
        *counts.entry(ch).or_default() -= 1;
    }
    counts.values().all(|&n| n == 0)
}

// "aaabcc" → "a3bc2". Aynı String'in sonuna eklenir, kopya oluşmaz: O(n)
fn compress(s: &str) -> String {
    let letters: Vec<char> = s.chars().collect();
    let mut out = String::new();
    for group in letters.chunk_by(|a, b| a == b) {
        out.push(group[0]);
        if group.len() > 1 {
            out += &group.len().to_string();
        }
    }
    out
}

// Tersten de aynı okunan en uzun parça: her ortadan dışa açıl. O(n²)
fn longest_palindrome(s: &str) -> String {
    let letters: Vec<char> = s.chars().collect();
    let mut best = 0..0;
    for center in 0..(2 * letters.len()).saturating_sub(1) {
        // [left, right) aralığı; çift center bir harfle, tek center boş aralıkla başlar
        let (mut left, mut right) = (center.div_ceil(2), center / 2 + 1);
        while left > 0 && right < letters.len() && letters[left - 1] == letters[right] {
            left -= 1;
            right += 1;
        }
        if right - left > best.len() {
            best = left..right;
        }
    }
    letters[best].iter().collect()
}

// --- deneme ---
fn main() {
    assert!(is_anagram("KABAK", "BAKKA"));
    assert!(!is_anagram("KABAK", "BAKAR"));
    assert!(!is_anagram("aab", "ab"));

    assert_eq!(compress("aaabcc"), "a3bc2");
    assert_eq!(compress("abc"), "abc");
    assert_eq!(compress(""), "");

    assert_eq!(longest_palindrome("kabakta"), "kabak");
    assert_eq!(longest_palindrome("xabbay"), "abba"); // orta, iki harfin arası
    assert_eq!(longest_palindrome(""), "");
    assert_eq!(("ağaç".len(), "ağaç".chars().count()), (6, 4)); // 6 byte, 4 harf
    println!("tamam");
}
