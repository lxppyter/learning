// Yerinde sıralar, yer değiştirme sayısını döndürür. Her zaman O(n²) karşılaştırma.
fn selection_sort(a: &mut [i32]) -> usize {
    let mut swaps = 0;
    for i in 0..a.len() {
        let mut smallest = i; // değeri değil index'i tut
        for j in i + 1..a.len() {
            if a[j] < a[smallest] {
                smallest = j;
            }
        }
        if smallest != i {
            a.swap(i, smallest); // tur başına en fazla bir yazma
            swaps += 1;
        }
    }
    swaps
}

// En büyük k eleman: k tur yeter. O(n · k)
fn largest_k(items: &[i32], k: usize) -> Vec<i32> {
    let mut a = items.to_vec();
    let count = k.min(a.len());
    for i in 0..count {
        let mut largest = i;
        for j in i + 1..a.len() {
            if a[j] > a[largest] {
                largest = j;
            }
        }
        a.swap(i, largest);
    }
    a.truncate(count);
    a
}

// --- deneme ---
fn main() {
    let mut a = [29, 10, 14, 37, 13];
    assert_eq!(selection_sort(&mut a), 3); // dersteki tablo
    assert_eq!(a, [10, 13, 14, 29, 37]);

    assert_eq!(selection_sort(&mut [1, 2, 3]), 0);
    assert_eq!(selection_sort(&mut []), 0);

    let mut b: Vec<i32> = (0..100).map(|i| (i * 37) % 100).collect();
    assert!(selection_sort(&mut b) <= 99);
    assert_eq!(b, (0..100).collect::<Vec<_>>());

    assert_eq!(largest_k(&[4, 9, 1, 7, 8], 3), vec![9, 8, 7]);
    assert_eq!(largest_k(&[1], 5), vec![1]);
    println!("tamam");
}
