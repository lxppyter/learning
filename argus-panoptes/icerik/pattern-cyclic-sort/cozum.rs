// 1..n arasındaki değerleri v - 1 index'ine yerleştirir; diğerlerine dokunmaz. O(n)
fn place(a: &mut [i32]) {
    let mut i = 0;
    while i < a.len() {
        // Değer 1..=n dışındaysa home None olur.
        let home = usize::try_from(a[i]).ok().filter(|v| (1..=a.len()).contains(v)).map(|v| v - 1);
        match home {
            // Gideceği yerde aynı değer varsa dur: tekrarlarda sonsuz döngüyü önler.
            Some(h) if a[h] != a[i] => a.swap(i, h),
            _ => i += 1, // yalnızca bu index'in işi bitince ilerle
        }
    }
}

// 1..n değerli array'de hiç geçmeyen sayılar ve yerinde olmayan tekrarlar.
fn missing_and_extra(items: &[i32]) -> (Vec<i32>, Vec<i32>) {
    let mut a = items.to_vec();
    place(&mut a);
    (1..).zip(a).filter(|(i, v)| i != v).unzip()
}

// Array'de olmayan en küçük pozitif sayı. O(n) süre, yerleştirme O(1) ek alan
fn first_missing_positive(items: &[i32]) -> usize {
    let mut a = items.to_vec();
    place(&mut a);
    let gap = a.iter().enumerate().position(|(i, &v)| v != i as i32 + 1);
    gap.unwrap_or(a.len()) + 1
}

// --- deneme ---
fn main() {
    let mut a = [3, 1, 5, 4, 2];
    place(&mut a);
    assert_eq!(a, [1, 2, 3, 4, 5]);

    let (missing, mut extra) = missing_and_extra(&[4, 3, 2, 7, 8, 2, 3, 1]);
    extra.sort();
    assert_eq!((missing, extra), (vec![5, 6], vec![2, 3]));
    assert_eq!(missing_and_extra(&[2, 3, 1, 8, 2, 3, 5, 1]).0, vec![4, 6, 7]);

    assert_eq!(first_missing_positive(&[3, 4, -1, 1]), 2);
    assert_eq!(first_missing_positive(&[7, 8, 9]), 1);
    assert_eq!(first_missing_positive(&[1, 2, 3]), 4);
    assert_eq!(first_missing_positive(&[1, 1]), 2); // tekrar sonsuz döngüye sokmaz
    assert_eq!(first_missing_positive(&[]), 1);
    println!("tamam");
}
