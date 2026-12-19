use std::cmp::Reverse;
use std::collections::BinaryHeap;

// g[a] = a'dan çıkan (neighbor, maliyet) çiftleri.
type Graph = Vec<Vec<(usize, u32)>>;

// Her node için uzaklık (ulaşılamıyorsa None) ve önceki node. O((V + E) log V)
fn dijkstra(g: &Graph, start: usize) -> (Vec<Option<u32>>, Vec<usize>) {
    let mut dist = vec![None; g.len()];
    let mut prev = vec![start; g.len()];
    dist[start] = Some(0);
    // BinaryHeap max-heap'tir; Reverse onu min-heap yapar.
    let mut heap = BinaryHeap::from([Reverse((0, start))]);
    while let Some(Reverse((d, n))) = heap.pop() {
        if dist[n].is_some_and(|best| d > best) {
            continue; // bayat kayıt: daha iyisi bulunmuş
        }
        for &(next, cost) in &g[n] {
            let nd = d + cost;
            if dist[next].is_none_or(|old| nd < old) {
                dist[next] = Some(nd);
                prev[next] = n;
                heap.push(Reverse((nd, next)));
            }
        }
    }
    (dist, prev)
}

fn path(g: &Graph, from: usize, to: usize) -> Option<Vec<usize>> {
    let (dist, prev) = dijkstra(g, from);
    dist[to]?; // ulaşılamıyorsa None
    let mut out = vec![to];
    let mut cur = to;
    while cur != from {
        cur = prev[cur];
        out.push(cur);
    }
    out.reverse();
    Some(out)
}

// --- deneme ---
fn build(edges: &[(usize, usize, u32)], n: usize) -> Graph {
    let mut g = vec![Vec::new(); n];
    for &(a, b, cost) in edges {
        g[a].push((b, cost));
        g[b].push((a, cost));
    }
    g
}

fn main() {
    // A=0 B=1 C=2 D=3 E=4 X=5
    let mut edges = [(0, 1, 4), (0, 2, 1), (2, 1, 2), (1, 3, 5), (2, 4, 8), (3, 4, 3)];
    let g = build(&edges, 6);
    assert_eq!(dijkstra(&g, 0).0, vec![Some(0), Some(3), Some(1), Some(8), Some(9), None]);
    assert_eq!(path(&g, 0, 3), Some(vec![0, 2, 1, 3]));
    assert_eq!(path(&g, 0, 0), Some(vec![0]));
    assert_eq!(path(&g, 0, 5), None); // ulaşılamaz

    edges[3].2 = 1; // B–D ucuzladı
    assert_eq!(dijkstra(&build(&edges, 6), 0).0[4], Some(7));
    println!("tamam");
}
