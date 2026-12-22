// Kare matrix'i yerinde, saat yönünde 90° döndürür. O(n²) süre, O(1) alan
fn rotate(m: &mut [Vec<i32>]) {
    for r in 0..m.len() {
        for c in r + 1..m.len() {
            let saved = m[r][c]; // transpose
            m[r][c] = m[c][r];
            m[c][r] = saved;
        }
    }
    for row in m {
        row.reverse();
    }
}

// Dıştan içe dolanarak bütün hücreler. O(satır · sütun)
fn spiral(m: &[Vec<i32>]) -> Vec<i32> {
    let mut out = Vec::new();
    let (mut top, mut left) = (0, 0);
    let (mut bottom, mut right) = (m.len(), m[0].len()); // dahil değil
    while top < bottom && left < right {
        out.extend((left..right).map(|c| m[top][c]));
        top += 1;
        out.extend((top..bottom).map(|r| m[r][right - 1]));
        right -= 1;
        if top < bottom {
            out.extend((left..right).rev().map(|c| m[bottom - 1][c])); // satır kaldıysa
            bottom -= 1;
        }
        if left < right {
            out.extend((top..bottom).rev().map(|r| m[r][left])); // sütun kaldıysa
            left += 1;
        }
    }
    out
}

// (r, c)'nin dört komşusundaki değerler; matrix'in dışına çıkanlar atlanır
fn neighbours(m: &[Vec<i32>], r: usize, c: usize) -> Vec<i32> {
    let directions = [(-1, 0), (0, 1), (1, 0), (0, -1)]; // yukarı, sağ, aşağı, sol
    let cell = |(dr, dc)| m.get(r.checked_add_signed(dr)?)?.get(c.checked_add_signed(dc)?).copied();
    directions.into_iter().filter_map(cell).collect()
}

// --- deneme ---
fn main() {
    let original = vec![vec![1, 2, 3], vec![4, 5, 6], vec![7, 8, 9]];
    assert_eq!(neighbours(&original, 1, 1), vec![2, 6, 8, 4]);
    assert_eq!(neighbours(&original, 0, 0), vec![2, 4]); // köşede iki komşu var

    let mut photo = original.clone();
    rotate(&mut photo);
    assert_eq!(photo, vec![vec![7, 4, 1], vec![8, 5, 2], vec![9, 6, 3]]);
    for _ in 0..3 {
        rotate(&mut photo); // dört kez döndürünce başa döner
    }
    assert_eq!(photo, original);

    let wide = [vec![1, 2, 3, 4], vec![5, 6, 7, 8], vec![9, 10, 11, 12]];
    assert_eq!(spiral(&wide), vec![1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7]);
    assert_eq!(spiral(&[vec![1, 2, 3]]), vec![1, 2, 3]); // tek satır iki kez okunmaz
    assert_eq!(spiral(&[vec![1], vec![2], vec![3]]), vec![1, 2, 3]);
    println!("tamam");
}
