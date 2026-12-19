use std::cmp::Ordering;

// Yarı açık aralık [lo, hi): usize eksiye düşemediği için Rust'ta en güvenli şablon.
// Bulursa index, yoksa None. O(log n)
fn binary_search(a: &[i32], x: i32) -> Option<usize> {
    let (mut lo, mut hi) = (0, a.len());
    while lo < hi {
        let mid = lo + (hi - lo) / 2;
        match a[mid].cmp(&x) {
            Ordering::Equal => return Some(mid),
            Ordering::Less => lo = mid + 1,
            Ordering::Greater => hi = mid,
        }
    }
    None
}

// x'ten küçük olmayan ilk konum.
fn lower_bound(a: &[i32], x: i32) -> usize {
    let (mut lo, mut hi) = (0, a.len());
    while lo < hi {
        let mid = lo + (hi - lo) / 2;
        if a[mid] < x {
            lo = mid + 1; // mid kesinlikle cevap değil
        } else {
            hi = mid; // mid cevap olabilir
        }
    }
    lo
}

// x'ten büyük ilk konum.
fn upper_bound(a: &[i32], x: i32) -> usize {
    let (mut lo, mut hi) = (0, a.len());
    while lo < hi {
        let mid = lo + (hi - lo) / 2;
        if a[mid] <= x {
            lo = mid + 1;
        } else {
            hi = mid;
        }
    }
    lo
}

// Döndürülmüş sıralı array: iki yarıdan en az biri her zaman sıralıdır.
fn search_rotated(a: &[i32], x: i32) -> Option<usize> {
    let (mut lo, mut hi) = (0, a.len());
    while lo < hi {
        let mid = lo + (hi - lo) / 2;
        if a[mid] == x {
            return Some(mid);
        }
        if a[lo] <= a[mid] {
            if a[lo] <= x && x < a[mid] {
                hi = mid; // sol yarı sıralı ve x içinde
            } else {
                lo = mid + 1;
            }
        } else if a[mid] < x && x <= a[hi - 1] {
            lo = mid + 1; // sağ yarı sıralı ve x içinde
        } else {
            hi = mid;
        }
    }
    None
}

// --- deneme ---
fn main() {
    let a = [1, 3, 4, 6, 7, 8, 10, 13, 14];
    for (i, &x) in a.iter().enumerate() {
        assert_eq!(binary_search(&a, x), Some(i));
    }
    assert_eq!(binary_search(&a, 11), None);
    assert_eq!(binary_search(&[], 1), None);

    assert_eq!(lower_bound(&[1, 3, 3, 3, 7], 3), 1);
    assert_eq!(upper_bound(&[1, 3, 3, 3, 7], 3), 4); // 4 - 1 = 3 tane 3 var
    assert_eq!(lower_bound(&[2, 5, 5, 5, 9], 6), 4);
    assert_eq!(lower_bound(&[1, 2], 99), 2); // hepsi küçük: array'in sonu
    for x in 0..16 {
        assert_eq!(lower_bound(&a, x), a.partition_point(|&v| v < x)); // hazır sürüm
    }

    let r = [6, 7, 9, 1, 3, 4];
    for (i, &x) in r.iter().enumerate() {
        assert_eq!(search_rotated(&r, x), Some(i));
    }
    assert_eq!(search_rotated(&r, 5), None);
    println!("tamam");
}
