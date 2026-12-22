// f[i][j]: a'nın ilk i, b'nin ilk j elemanının en uzun ortak kısmı. O(n · m)
fn lcs_table<T: PartialEq>(a: &[T], b: &[T]) -> Vec<Vec<usize>> {
    let mut f = vec![vec![0; b.len() + 1]; a.len() + 1];
    for i in 1..=a.len() {
        for j in 1..=b.len() {
            f[i][j] = if a[i - 1] == b[j - 1] {
                f[i - 1][j - 1] + 1
            } else {
                f[i - 1][j].max(f[i][j - 1])
            };
        }
    }
    f
}

// "  x" değişmedi, "- x" silindi, "+ x" eklendi
fn diff(a: &[&str], b: &[&str]) -> Vec<String> {
    let f = lcs_table(a, b);
    let mut out = Vec::new();
    let (mut i, mut j) = (a.len(), b.len());
    while i > 0 || j > 0 {
        if i > 0 && j > 0 && a[i - 1] == b[j - 1] {
            i -= 1;
            j -= 1;
            out.push(format!("  {}", a[i]));
        } else if j > 0 && (i == 0 || f[i][j - 1] >= f[i - 1][j]) {
            j -= 1;
            out.push(format!("+ {}", b[j]));
        } else {
            i -= 1;
            out.push(format!("- {}", a[i]));
        }
    }
    out.reverse();
    out
}

// a'yı b'ye çevirmek için en az silme, ekleme ve değiştirme. O(n · m) süre, O(m) alan
fn edit_distance(a: &str, b: &str) -> usize {
    let b: Vec<char> = b.chars().collect();
    let mut prev: Vec<usize> = (0..=b.len()).collect(); // boştan b'ye: j ekleme
    for (i, x) in a.chars().enumerate() {
        let mut row = vec![i + 1]; // boşa inmek: i + 1 silme
        for (j, &y) in b.iter().enumerate() {
            let replace = prev[j] + usize::from(x != y);
            row.push(replace.min(prev[j + 1] + 1).min(row[j] + 1));
        }
        prev = row;
    }
    prev[b.len()]
}

// --- deneme ---
fn main() {
    let lcs = |a: &str, b: &str| lcs_table(a.as_bytes(), b.as_bytes())[a.len()][b.len()];
    assert_eq!(lcs("KALEM", "KEMAL"), 3);
    assert_eq!(lcs("ABCB", "BDCB"), 3);
    assert_eq!(lcs("", "ABC"), 0);

    let got = diff(&["K", "A", "L", "E", "M"], &["K", "E", "M", "A", "L"]);
    assert_eq!(got, ["  K", "- A", "- L", "  E", "  M", "+ A", "+ L"]);
    assert_eq!(diff(&["bir", "iki"], &["sıfır", "bir", "iki"]), ["+ sıfır", "  bir", "  iki"]);
    assert_eq!(diff(&["bir"], &[]), ["- bir"]);

    assert_eq!(edit_distance("kitten", "sitting"), 3);
    assert_eq!(edit_distance("", "abc"), 3);
    println!("tamam");
}
