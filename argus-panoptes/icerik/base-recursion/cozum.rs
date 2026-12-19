struct Folder {
    own: u64,
    children: Vec<Folder>,
}

// Klasörün boyutu = kendi dosyaları + alt klasörlerinin boyutu. O(klasör sayısı)
fn size(folder: &Folder) -> u64 {
    // Alt klasör yoksa toplam 0: base case
    folder.own + folder.children.iter().map(size).sum::<u64>()
}

// Aynı iş, recursion olmadan: bekleyen klasörleri kendi stack'imizde tutarız.
fn size_with_stack(root: &Folder) -> u64 {
    let (mut total, mut waiting) = (0, vec![root]);
    while let Some(folder) = waiting.pop() {
        total += folder.own;
        waiting.extend(&folder.children);
    }
    total
}

// base üzeri exp. Üs her çağrıda yarıya iner: O(log exp)
fn power(base: u64, exp: u32) -> u64 {
    if exp == 0 {
        return 1; // base case
    }
    let half = power(base, exp / 2); // bir kez hesapla, iki kez kullan
    if exp % 2 == 0 { half * half } else { half * half * base }
}

// --- deneme ---
fn leaf(own: u64) -> Folder {
    Folder { own, children: vec![] }
}

fn main() {
    let trip = Folder { own: 5, children: vec![leaf(8)] };
    let photos = Folder { own: 3, children: vec![trip, leaf(2)] };
    assert_eq!(size(&photos), 18);
    assert_eq!(size_with_stack(&photos), 18);
    assert_eq!(size(&leaf(0)), 0);

    // Geniş bir klasör: 100.000 alt klasör
    let wide = Folder { own: 0, children: (0..100_000).map(|_| leaf(1)).collect() };
    assert_eq!(size_with_stack(&wide), 100_000);

    assert_eq!(power(2, 10), 1024);
    assert_eq!(power(2, 13), 8192);
    assert_eq!(power(7, 0), 1);
    println!("tamam");
}
