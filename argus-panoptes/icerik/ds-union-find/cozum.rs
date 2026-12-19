// Path compression + union by size: işlem başına pratikte sabit süre.
struct UnionFind {
    parent: Vec<usize>,
    size: Vec<usize>,
    count: usize, // grup sayısı
}

impl UnionFind {
    fn new(n: usize) -> Self {
        UnionFind { parent: (0..n).collect(), size: vec![1; n], count: n } // herkes kendi root'u
    }

    // Root'u bulur; yoldaki her elemanı doğrudan root'a bağlar. Döngüyle yazıldı.
    fn find(&mut self, mut x: usize) -> usize {
        let mut root = x;
        while self.parent[root] != root {
            root = self.parent[root];
        }
        while self.parent[x] != root {
            let next = self.parent[x];
            self.parent[x] = root;
            x = next;
        }
        root
    }

    // Zaten aynı gruptaysa false döner (undirected graph'ta cycle sinyali).
    fn union(&mut self, a: usize, b: usize) -> bool {
        let (mut ra, mut rb) = (self.find(a), self.find(b));
        if ra == rb {
            return false;
        }
        if self.size[ra] < self.size[rb] {
            std::mem::swap(&mut ra, &mut rb); // küçük tree büyüğün altına
        }
        self.parent[rb] = ra;
        self.size[ra] += self.size[rb];
        self.count -= 1;
        true
    }

    fn connected(&mut self, a: usize, b: usize) -> bool {
        self.find(a) == self.find(b)
    }
}

// Tree'ye eklenince cycle kapatan ilk edge (node'lar 1..n).
fn redundant_connection(edges: &[(usize, usize)]) -> Option<(usize, usize)> {
    let mut uf = UnionFind::new(edges.len() + 1);
    edges.iter().copied().find(|&(u, v)| !uf.union(u, v))
}

// --- deneme: dersteki tablo ---
fn main() {
    let mut uf = UnionFind::new(6);
    uf.union(0, 1);
    uf.union(2, 3);
    uf.union(1, 3);
    assert_eq!(uf.count, 3);
    assert!(uf.connected(0, 2));
    assert!(!uf.union(0, 3)); // zaten bağlı
    assert_eq!(uf.count, 3);
    assert!(!uf.connected(4, 5));

    let mut five = UnionFind::new(5);
    for (a, b) in [(0, 1), (1, 2), (3, 4), (2, 4)] {
        five.union(a, b);
    }
    assert_eq!(five.count, 1);

    assert_eq!(redundant_connection(&[(1, 2), (1, 3), (2, 3)]), Some((2, 3)));
    assert_eq!(redundant_connection(&[(1, 2), (2, 3), (3, 4), (1, 4), (1, 5)]), Some((1, 4)));

    let mut big = UnionFind::new(200_000); // uzun zincir: recursive olmayan find taşmaz
    for i in 1..200_000 {
        big.union(i - 1, i);
    }
    assert_eq!(big.count, 1);
    println!("tamam");
}
