// a[i]'yi max-heap olan a içinde yerine indirir. O(log n)
fn sift_down(a: &mut [i32], mut i: usize) {
    loop {
        let mut largest = i;
        for c in [2 * i + 1, 2 * i + 2] {
            if c < a.len() && a[c] > a[largest] {
                largest = c;
            }
        }
        if largest == i {
            return;
        }
        a.swap(i, largest);
        i = largest;
    }
}

fn build_max_heap(a: &mut [i32]) {
    for i in (0..a.len() / 2).rev() {
        sift_down(a, i); // toplam O(n)
    }
}

// Yerinde sıralar. En kötü durumda da O(n log n), ek alan O(1).
fn heap_sort(a: &mut [i32]) {
    build_max_heap(a);
    for end in (1..a.len()).rev() {
        a.swap(0, end); // en büyük yerine oturdu
        sift_down(&mut a[..end], 0); // slice, heap'in güncel boyutudur
    }
}

// En büyük k eleman, büyükten küçüğe. O(n + k log n)
fn largest_k(items: &[i32], k: usize) -> Vec<i32> {
    let mut a = items.to_vec();
    let mut out = Vec::new();
    build_max_heap(&mut a);
    while out.len() < k && !a.is_empty() {
        out.push(a.swap_remove(0)); // root'u al, son elemanı yerine koy
        if !a.is_empty() {
            sift_down(&mut a, 0);
        }
    }
    out
}

// --- deneme ---
fn main() {
    let mut h = [4, 10, 3, 5, 1];
    build_max_heap(&mut h);
    assert_eq!(h, [10, 5, 3, 4, 1]); // dersteki heap
    heap_sort(&mut h);
    assert_eq!(h, [1, 3, 4, 5, 10]);

    for mut data in [vec![], vec![1], vec![2, 1], vec![3, 3, 3], vec![5, -2, 0, 9, -7, 5]] {
        let mut want = data.clone();
        want.sort();
        heap_sort(&mut data);
        assert_eq!(data, want);
    }
    let mut big: Vec<i32> = (0..10_007).map(|i| (i * 7919) % 10_007).collect();
    heap_sort(&mut big);
    assert_eq!(big, (0..10_007).collect::<Vec<_>>());

    assert_eq!(largest_k(&[4, 10, 3, 5, 1], 2), vec![10, 5]);
    assert_eq!(largest_k(&[1], 3), vec![1]);
    println!("tamam");
}
