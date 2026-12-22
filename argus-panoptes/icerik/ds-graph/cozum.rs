// Adjacency list: her node için neighbor listesi. O(V + E) bellek.
fn adjacency_list(n: usize, edges: &[(usize, usize)], directed: bool) -> Vec<Vec<usize>> {
    let mut adj = vec![Vec::new(); n];
    for &(u, v) in edges {
        adj[u].push(v);
        if !directed {
            adj[v].push(u); // undirected edge iki kez yazılır
        }
    }
    adj
}

// Adjacency matrix: V × V tablo. O(V²) bellek, "bağlı mı?" O(1).
fn adjacency_matrix(n: usize, edges: &[(usize, usize)], directed: bool) -> Vec<Vec<u8>> {
    let mut m = vec![vec![0u8; n]; n];
    for &(u, v) in edges {
        m[u][v] = 1;
        if !directed {
            m[v][u] = 1;
        }
    }
    m
}

fn edge_count(adj: &[Vec<usize>], directed: bool) -> usize {
    let total: usize = adj.iter().map(|l| l.len()).sum();
    if directed { total } else { total / 2 } // degree'lerin toplamı = 2E
}

// Kasabanın yargıcı: kimseye güvenmez (out 0), herkes ona güvenir (in n-1).
// Kişiler 1'den n'e numaralı. O(V + E).
fn find_judge(n: usize, trust: &[(usize, usize)]) -> Option<usize> {
    let (mut inn, mut out) = (vec![0; n + 1], vec![0; n + 1]);
    for &(a, b) in trust {
        out[a] += 1;
        inn[b] += 1;
    }
    (1..=n).find(|&p| out[p] == 0 && inn[p] == n - 1)
}

// --- deneme ---
fn main() {
    let edges = [(0, 1), (0, 2), (1, 2), (2, 3)];
    assert_eq!(adjacency_list(4, &edges, true), vec![vec![1, 2], vec![2], vec![3], vec![]]);
    assert_eq!(adjacency_list(4, &edges, false), vec![vec![1, 2], vec![0, 2], vec![0, 1, 3], vec![2]]);
    assert_eq!(
        adjacency_matrix(4, &edges, true),
        vec![vec![0, 1, 1, 0], vec![0, 0, 1, 0], vec![0, 0, 0, 1], vec![0, 0, 0, 0]]
    );
    assert_eq!(edge_count(&adjacency_list(4, &edges, false), false), 4);
    assert_eq!(edge_count(&adjacency_list(4, &edges, true), true), 4);

    assert_eq!(find_judge(3, &[(1, 3), (2, 3)]), Some(3));
    assert_eq!(find_judge(3, &[(1, 3), (2, 3), (3, 1)]), None);
    assert_eq!(find_judge(1, &[]), Some(1));
    println!("tamam");
}
