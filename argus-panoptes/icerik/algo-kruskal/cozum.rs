use std::collections::BTreeMap;

type Edge = (usize, usize, u32); // (a, b, maliyet)

struct UnionFind {
    parent: Vec<usize>,
    size: Vec<usize>,
    groups: usize,
}

impl UnionFind {
    fn new(n: usize) -> Self {
        UnionFind { parent: (0..n).collect(), size: vec![1; n], groups: n }
    }

    fn find(&mut self, mut x: usize) -> usize {
        while self.parent[x] != x {
            self.parent[x] = self.parent[self.parent[x]];
            x = self.parent[x];
        }
        x
    }

    // Ayrı grupları birleştirir; zaten aynı gruptaysa false.
    fn union(&mut self, a: usize, b: usize) -> bool {
        let (mut a, mut b) = (self.find(a), self.find(b));
        if a == b {
            return false;
        }
        if self.size[a] < self.size[b] {
            (a, b) = (b, a);
        }
        self.parent[b] = a;
        self.size[a] += self.size[b];
        self.groups -= 1;
        true
    }
}

fn by_cost(edges: &[Edge]) -> Vec<Edge> {
    let mut sorted = edges.to_vec(); // girdiyi bozma
    sorted.sort_by_key(|e| e.2);
    sorted
}

// MST kenarları ve toplam; graph bağlı değilse None. O(E log E)
fn kruskal(n: usize, edges: &[Edge]) -> Option<(Vec<Edge>, u32)> {
    let mut uf = UnionFind::new(n);
    // Aynı gruptaki iki ucu bağlayan kenar döngü oluşturur; filter onu atar.
    let tree: Vec<Edge> = by_cost(edges).into_iter().filter(|e| uf.union(e.0, e.1)).take(n - 1).collect();
    let total = tree.iter().map(|e| e.2).sum();
    (tree.len() == n - 1).then_some((tree, total))
}

// Noktaları k gruba ayırır: k grup kalınca birleştirmeyi bırak.
fn cluster(n: usize, edges: &[Edge], k: usize) -> Vec<Vec<usize>> {
    let mut uf = UnionFind::new(n);
    for (a, b, _) in by_cost(edges) {
        if uf.groups <= k {
            break;
        }
        uf.union(a, b);
    }
    let mut groups: BTreeMap<usize, Vec<usize>> = BTreeMap::new();
    for i in 0..n {
        groups.entry(uf.find(i)).or_default().push(i);
    }
    let mut out: Vec<_> = groups.into_values().collect();
    out.sort();
    out
}

// --- deneme ---
fn main() {
    // A=0 B=1 C=2 D=3
    let edges = [(0, 2, 4), (1, 3, 6), (0, 1, 1), (2, 3, 3), (1, 2, 2)];
    assert_eq!(kruskal(4, &edges), Some((vec![(0, 1, 1), (1, 2, 2), (2, 3, 3)], 6)));
    assert_eq!(kruskal(5, &edges), None); // bağlı değil
    let other = [(0, 1, 1), (2, 3, 1), (0, 2, 5), (1, 3, 2), (3, 4, 7)];
    assert_eq!(kruskal(5, &other).unwrap().1, 11);

    let points = [1u32, 2, 3, 50, 51, 200]; // doğru üzerindeki noktalar
    let mut pairs = Vec::new();
    for i in 0..points.len() {
        for j in i + 1..points.len() {
            pairs.push((i, j, points[j] - points[i]));
        }
    }
    assert_eq!(cluster(points.len(), &pairs, 3), vec![vec![0, 1, 2], vec![3, 4], vec![5]]);
    println!("tamam");
}
