// lps[i]: p[..=i] parçasının hem başı hem sonu olan en uzun kısmı (kendisi hariç). O(m)
fn build_lps(p: &[char]) -> Vec<usize> {
    let mut lps = vec![0; p.len()];
    let mut k = 0; // şu ana kadar uyuşan uzunluk
    for i in 1..p.len() {
        while k > 0 && p[i] != p[k] {
            k = lps[k - 1]; // geri çekil
        }
        if p[i] == p[k] {
            k += 1;
        }
        lps[i] = k;
    }
    lps
}

// p'nin text içinde başladığı bütün konumlar (örtüşenler dahil). O(n + m)
fn search(text: impl Iterator<Item = char>, p: &str) -> Vec<usize> {
    let p: Vec<char> = p.chars().collect();
    let (lps, mut found, mut k) = (build_lps(&p), Vec::new(), 0);
    if p.is_empty() {
        return found;
    }
    for (i, ch) in text.enumerate() {
        // Metin tek yönde okunur, geri dönülmez.
        while k > 0 && ch != p[k] {
            k = lps[k - 1];
        }
        if ch == p[k] {
            k += 1;
        }
        if k == p.len() {
            found.push(i + 1 - k);
            k = lps[k - 1]; // örtüşen eşleşmeler için devam
        }
    }
    found
}

// s, küçük bir parçanın tekrarı mı? Öyleyse o parça, değilse None.
fn repeated_unit(s: &str) -> Option<String> {
    let chars: Vec<char> = s.chars().collect();
    let last = *build_lps(&chars).last()?;
    let unit = chars.len() - last;
    (last > 0 && chars.len() % unit == 0).then(|| chars[..unit].iter().collect())
}

// --- deneme ---
fn main() {
    let lps = |s: &str| build_lps(&s.chars().collect::<Vec<_>>());
    assert_eq!(lps("ABABC"), vec![0, 0, 1, 2, 0]); // dersteki tablo
    assert_eq!(lps("AABAA"), vec![0, 1, 0, 1, 2]);

    assert_eq!(search("ABABABC".chars(), "ABABC"), vec![2]);
    assert_eq!(search("AAAA".chars(), "AA"), vec![0, 1, 2]);
    assert!(search("merhaba".chars(), "xyz").is_empty());
    assert!(search("kısa".chars(), "çok uzun kelime").is_empty());

    // Akış: harfler tek tek geliyor, saklanmıyor.
    let stream = std::iter::repeat_n('A', 100_000).chain(['B']);
    assert_eq!(search(stream, &("A".repeat(50) + "B")), vec![99_950]);

    assert_eq!(repeated_unit("ABABAB").as_deref(), Some("AB"));
    assert_eq!(repeated_unit("ABABA"), None);
    println!("tamam");
}
