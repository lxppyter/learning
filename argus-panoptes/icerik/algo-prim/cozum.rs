use std::cmp::Reverse;
use std::collections::BinaryHeap;

type Edge = (usize, usize, u32); // (a, b, maliyet)

// n node'lu undirected graph. MST edge'leri ve toplam; graph bağlı değilse None. O(E log V)
fn prim(n: usize, edges: &[Edge]) -> Option<(Vec<Edge>, u32)> {
    let mut adj = vec![Vec::new(); n];
    for &(a, b, cost) in edges {
        adj[a].push((b, cost));
        adj[b].push((a, cost));
    }
    let mut in_tree = vec![false; n];
    let mut heap = BinaryHeap::new(); // Reverse ile min-heap: (maliyet, içerideki, dışarıdaki)
    let (mut tree, mut total) = (Vec::new(), 0);
    let mut v = 0; // tree'ye son katılan
    loop {
        in_tree[v] = true;
        for &(to, cost) in &adj[v] {
            if !in_tree[to] {
                heap.push(Reverse((cost, v, to))); // dışarı çıkan edge'ler
            }
        }
        if tree.len() == n - 1 {
            return Some((tree, total));
        }
        // İki ucu da tree'de olanları atla; edge biterse graph bağlı değildir.
        let (cost, a, b) = loop {
            let Reverse(e) = heap.pop()?;
            if !in_tree[e.2] {
                break e;
            }
        };
        tree.push((a, b, cost));
        total += cost;
        v = b;
    }
}

// --- deneme ---
fn main() {
    // A=0 B=1 C=2 D=3
    let edges = [(0, 1, 1), (0, 2, 4), (1, 2, 2), (1, 3, 6), (2, 3, 3)];
    assert_eq!(prim(4, &edges), Some((vec![(0, 1, 1), (1, 2, 2), (2, 3, 3)], 6))); // dersteki tablo
    assert_eq!(prim(5, &edges), None); // 4 numaralı node'a hat yok
    assert_eq!(prim(1, &[]), Some((vec![], 0)));

    let plus_ten = edges.map(|(a, b, c)| (a, b, c + 10));
    assert_eq!(prim(4, &plus_ten).unwrap().1, 6 + 3 * 10); // aynı tree
    println!("tamam");
}
