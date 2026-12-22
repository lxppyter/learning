// Yerinde sıralar, yer değiştirme sayısını döndürür. O(n²), sıralı array'de O(n).
fn bubble_sort<T, K: Ord>(a: &mut [T], key: impl Fn(&T) -> K) -> usize {
    let mut swaps = 0;
    for end in (1..a.len()).rev() {
        let mut swapped = false; // her turun başında sıfırla
        for j in 0..end {
            if key(&a[j + 1]) < key(&a[j]) {
                a.swap(j, j + 1);
                swapped = true;
                swaps += 1;
            }
        }
        if !swapped {
            break; // değişiklik yok: array sıralı
        }
    }
    swaps
}

// --- deneme ---
fn main() {
    let mut a = [5, 1, 4, 2];
    bubble_sort(&mut a, |&x| x);
    assert_eq!(a, [1, 2, 4, 5]);

    assert_eq!(bubble_sort(&mut [3, 2, 1], |&x| x), 3); // ters çift sayısı
    assert_eq!(bubble_sort(&mut [1, 2, 3], |&x| x), 0);
    let mut empty: [i32; 0] = [];
    assert_eq!(bubble_sort(&mut empty, |&x| x), 0);

    // Stability: yaşı eşit olanların sırası korunur.
    let mut people = [("Ali", 30), ("Ece", 25), ("Can", 30), ("Su", 25)];
    bubble_sort(&mut people, |p| p.1);
    assert_eq!(people.map(|p| p.0), ["Ece", "Su", "Ali", "Can"]);
    println!("tamam");
}
