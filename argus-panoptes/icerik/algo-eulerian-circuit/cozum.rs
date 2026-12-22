// Yönlü graph'ta her edge'i tam bir kez kullanan yol. O(V + E)
fn euler_path(n: usize, edges: &[(usize, usize)]) -> Option<Vec<usize>> {
    let mut out = vec![vec![]; n];
    let mut extra = vec![0i32; n]; // çıkış − giriş
    for &(from, to) in edges {
        out[from].push(to);
        extra[from] += 1;
        extra[to] -= 1;
    }
    let starts = extra.iter().filter(|&&d| d == 1).count();
    if starts > 1 || extra.iter().any(|d| d.abs() > 1) {
        return None;
    }
    if edges.is_empty() {
        return Some(vec![]);
    }

    // Çıkışı fazla olan node, yoksa çıkışı olan herhangi biri
    let start = extra.iter().position(|&d| d == 1).unwrap_or(edges[0].0);
    let (mut stack, mut path) = (vec![start], vec![]);
    while let Some(&node) = stack.last() {
        if let Some(next) = out[node].pop() {
            stack.push(next); // sokağı kullan
        } else {
            path.push(node); // sıkıştı: rotaya yaz
            stack.pop();
        }
    }
    path.reverse();
    // Eksik kaldıysa graph bağlı değildir
    (path.len() == edges.len() + 1).then_some(path)
}

// --- deneme ---
fn main() {
    assert_eq!(euler_path(4, &[(0, 1), (1, 2), (2, 0), (0, 3)]), Some(vec![0, 1, 2, 0, 3]));
    assert_eq!(euler_path(3, &[(0, 1), (1, 2), (2, 0)]), Some(vec![0, 1, 2, 0])); // circuit
    assert_eq!(euler_path(3, &[(0, 1), (0, 2)]), None); // 0'dan iki çıkış, giriş yok
    assert_eq!(euler_path(4, &[(0, 1), (1, 0), (2, 3), (3, 2)]), None); // ayrık iki halka
    assert_eq!(euler_path(2, &[]), Some(vec![]));

    // Uzun bir gezintinin edge'leri: bir yol olduğu kesin
    let pairs = |walk: &[usize]| -> Vec<(usize, usize)> {
        walk.windows(2).map(|w| (w[0], w[1])).collect()
    };
    let walk: Vec<usize> = (0..=500).map(|i| (i * i * 31 + i) % 50).collect();
    let mut edges = pairs(&walk);
    let mut used = pairs(&euler_path(50, &edges).unwrap());
    edges.sort();
    used.sort();
    assert_eq!(used, edges); // her edge bir kez
    println!("tamam");
}
