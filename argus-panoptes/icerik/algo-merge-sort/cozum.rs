// Stable sıralama. Yeni array ve ters çift sayısı döndürür. O(n log n), ek alan O(n)
fn merge_sort<T: Clone, K: Ord>(items: &[T], key: fn(&T) -> K) -> (Vec<T>, usize) {
    let mut a = items.to_vec();
    let mut buf = items.to_vec(); // tek yardımcı array yeter
    let inversions = sort(&mut a, &mut buf, key);
    (a, inversions)
}

fn sort<T: Clone, K: Ord>(a: &mut [T], buf: &mut [T], key: fn(&T) -> K) -> usize {
    let n = a.len();
    if n < 2 {
        return 0; // 0 ya da 1 eleman sıralıdır
    }
    let mid = n / 2;
    let mut inversions = sort(&mut a[..mid], &mut buf[..mid], key);
    inversions += sort(&mut a[mid..], &mut buf[mid..], key);
    let (mut i, mut j) = (0, mid);
    for slot in buf.iter_mut() {
        // Eşitlikte soldakini al: stability buradan gelir.
        if j >= n || (i < mid && key(&a[i]) <= key(&a[j])) {
            *slot = a[i].clone();
            i += 1;
        } else {
            inversions += mid - i; // sağdaki, soldaki kalanların hepsinden küçük
            *slot = a[j].clone();
            j += 1;
        }
    }
    a.clone_from_slice(buf);
    inversions
}

// --- deneme ---
fn main() {
    let id = |x: &i32| *x;
    assert_eq!(merge_sort(&[38, 27, 43, 3], id).0, vec![3, 27, 38, 43]);
    assert_eq!(merge_sort(&[], id).0, Vec::<i32>::new());
    assert_eq!(merge_sort(&[1], id).0, vec![1]);

    assert_eq!(merge_sort(&[3, 1, 2], id).1, 2);
    assert_eq!(merge_sort(&[5, 4, 3, 2, 1], id).1, 10);
    assert_eq!(merge_sort(&[2, 2, 2], id).1, 0);

    let people = [("Ali", 30), ("Ece", 25), ("Can", 30), ("Su", 25)];
    let names: Vec<_> = merge_sort(&people, |p| p.1).0.iter().map(|p| p.0).collect();
    assert_eq!(names, ["Ece", "Su", "Ali", "Can"]);

    let big: Vec<i32> = (0..10_007).map(|i| (i * 7919) % 10_007).collect();
    assert_eq!(merge_sort(&big, id).0, (0..10_007).collect::<Vec<_>>());
    println!("tamam");
}
