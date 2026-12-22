use std::collections::HashSet;

// Defne'nin ilk kodu: herkesi herkesle karşılaştır. O(n²) süre, O(1) bellek
fn has_duplicate_slow(emails: &[String]) -> (bool, usize) {
    let mut steps = 0;
    for i in 0..emails.len() {
        for j in i + 1..emails.len() {
            steps += 1;
            if emails[i] == emails[j] {
                return (true, steps);
            }
        }
    }
    (false, steps)
}

// Görülenleri sakla, her e-postaya bir kez bak. O(n) süre, O(n) bellek
fn has_duplicate(emails: &[String]) -> (bool, usize) {
    let mut seen = HashSet::new();
    for (i, email) in emails.iter().enumerate() {
        if !seen.insert(email) {
            return (true, i + 1); // insert false döndüyse zaten vardı
        }
    }
    (false, emails.len())
}

// n kaç kez ikiye bölününce 1'e iner? O(log n)
fn halvings(mut n: u32) -> u32 {
    let mut steps = 0;
    while n > 1 {
        n /= 2;
        steps += 1;
    }
    steps
}

// --- deneme ---
fn main() {
    let users = |n: usize| -> Vec<String> { (0..n).map(|i| format!("kullanici{i}@ornek.com")).collect() };
    assert_eq!(has_duplicate_slow(&users(100)), (false, 4950));
    assert_eq!(has_duplicate(&users(100)), (false, 100));

    // Girdi 10 katına çıkınca: biri yaklaşık 100 kat, diğeri tam 10 kat iş yapar.
    assert_eq!(has_duplicate_slow(&users(1000)), (false, 499_500));
    assert_eq!(has_duplicate(&users(1000)), (false, 1000));

    let twice = ["a", "b", "a"].map(String::from);
    assert!(has_duplicate_slow(&twice).0 && has_duplicate(&twice).0);
    assert!(!has_duplicate(&[]).0);

    assert_eq!(halvings(1000), 9); // log₂ 1000 ≈ 9,97
    assert_eq!(halvings(1_000_000), 19);
    println!("tamam");
}
