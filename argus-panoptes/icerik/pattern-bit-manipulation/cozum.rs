// İzin bayrakları: her özelliğe bir bit.
const READ: u8 = 1 << 0;
const WRITE: u8 = 1 << 1;
const EXEC: u8 = 1 << 2;

fn has(perm: u8, mask: u8) -> bool {
    perm & mask == mask // Rust'ta & önce gelir
}

// Çiftler birbirini yok eder, tek geçen kalır. O(n) süre, O(1) alan
fn single_number(a: &[i32]) -> i32 {
    a.iter().fold(0, |acc, x| acc ^ x)
}

// 0..n arasından eksik olan: index'leri ve değerleri birlikte XOR'la.
fn missing_number(a: &[usize]) -> usize {
    a.iter().enumerate().fold(a.len(), |acc, (i, x)| acc ^ i ^ x)
}

// Tek kez geçen iki sayı.
fn two_singles(a: &[i32]) -> (i32, i32) {
    let both = single_number(a); // x ^ y
    let bit = both & both.wrapping_neg(); // x ile y'nin farklı olduğu bir bit
    let x = a.iter().filter(|&v| v & bit != 0).fold(0, |acc, v| acc ^ v);
    (x, both ^ x)
}

// 1 olan bitlerin sayısı: her adımda en sağdaki 1'i sil. Hazırı: x.count_ones()
fn count_ones(mut x: u32) -> u32 {
    let mut n = 0;
    while x != 0 {
        x &= x - 1;
        n += 1;
    }
    n
}

// Hazırı: işaretsiz sayılarda x.is_power_of_two()
fn is_power_of_two(x: i32) -> bool {
    x > 0 && x & (x - 1) == 0
}

// Alt kümeler: 0'dan 2ⁿ - 1'e her sayı bir küme. O(n · 2ⁿ)
fn subsets<T: Clone>(items: &[T]) -> Vec<Vec<T>> {
    (0..1u32 << items.len())
        .map(|mask| (0..items.len()).filter(|i| mask >> i & 1 == 1).map(|i| items[i].clone()).collect())
        .collect()
}

// --- deneme ---
fn main() {
    let mut perm = READ | WRITE;
    assert_eq!(perm, 0b011);
    assert!(has(perm, READ) && !has(perm, EXEC));
    assert!(!has(perm, READ | EXEC)); // ikisi birden yok
    perm &= !WRITE; // Rust'ta bitleri ters çeviren işlem !
    assert_eq!(perm, READ);
    assert_eq!(perm ^ EXEC, READ | EXEC);

    assert_eq!(single_number(&[4, 1, 2, 1, 2]), 4);
    assert_eq!(missing_number(&[3, 0, 1]), 2);
    let (x, y) = two_singles(&[1, 2, 1, 3, 2, 5]);
    assert_eq!((x.min(y), x.max(y)), (3, 5));

    assert_eq!(40 & 39, 32);
    assert_eq!(40 & -40, 8);
    for x in (0..1000).chain([u32::MAX]) {
        assert_eq!(count_ones(x), x.count_ones());
    }
    assert_eq!([1, 2, 3, 64, 0, -8].map(is_power_of_two), [true, true, false, true, false, false]);

    assert_eq!(subsets(&["A", "B"]), vec![vec![], vec!["A"], vec!["B"], vec!["A", "B"]]);
    assert_eq!(subsets(&["A", "B", "C"])[5], vec!["A", "C"]); // 101
    println!("tamam");
}
