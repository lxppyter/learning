// Kalası verilen noktalardan kesmenin en düşük ücreti; her kesim parçanın boyu kadar. O(n³)
fn cut_cost(length: u32, cuts: &[u32]) -> u32 {
    let mut points = vec![0, length];
    points.extend(cuts);
    points.sort();
    let n = points.len();
    let mut f = vec![vec![0; n]; n]; // f[i][j]: i ile j noktası arası
    for gap in 2..n { // kısa parçadan uzuna
        for i in 0..n - gap {
            let j = i + gap;
            let best = (i + 1..j).map(|k| f[i][k] + f[k][j]).min().unwrap(); // ilk kesim k'da
            f[i][j] = points[j] - points[i] + best;
        }
    }
    f[0][n - 1]
}

// Harf silerek elde edilen en uzun palindrome'un boyu. O(n²)
fn longest_palindrome(s: &str) -> usize {
    let s: Vec<char> = s.chars().collect();
    let n = s.len();
    if n == 0 {
        return 0;
    }
    let mut f = vec![vec![0; n]; n]; // f[i][j]: s[i..j]
    for i in (0..n).rev() { // f[i+1] hazır olsun diye sondan başa
        f[i][i] = 1;
        for j in i + 1..n {
            f[i][j] = if s[i] == s[j] { f[i + 1][j - 1] + 2 } else { f[i + 1][j].max(f[i][j - 1]) };
        }
    }
    f[0][n - 1]
}

// --- deneme ---
fn main() {
    assert_eq!(cut_cost(10, &[2, 4, 7]), 20);
    assert_eq!(cut_cost(10, &[7, 2, 4]), 20); // sıra önemli değil
    assert_eq!(cut_cost(10, &[3]), 10);
    assert_eq!(cut_cost(10, &[]), 0);

    assert_eq!(longest_palindrome("KAYMAK"), 5); // KAYAK
    assert_eq!(longest_palindrome("ABC"), 1);
    assert_eq!(longest_palindrome("AA"), 2);
    assert_eq!(longest_palindrome(""), 0);
    println!("tamam");
}
