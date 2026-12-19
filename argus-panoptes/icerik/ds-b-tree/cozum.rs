#[derive(Default)]
struct BNode {
    keys: Vec<i32>,
    children: Vec<BNode>, // yaprakta boş
}

impl BNode {
    fn is_leaf(&self) -> bool {
        self.children.is_empty()
    }
}

// Minimum derece t: her node'da (kök hariç) t-1 ile 2t-1 arası anahtar.
// Ekleme ve arama var; silme, node birleştirme gerektirdiği için burada yok.
struct BTree {
    t: usize,
    root: BNode,
}

// Dolu olan i'inci çocuğu böler: ortadaki anahtar yukarı çıkar.
fn split_child(parent: &mut BNode, i: usize, t: usize) {
    let left = &mut parent.children[i];
    let mut right = BNode { keys: left.keys.split_off(t), children: Vec::new() };
    let middle = left.keys.pop().unwrap();
    if !left.is_leaf() {
        right.children = left.children.split_off(t);
    }
    parent.keys.insert(i, middle);
    parent.children.insert(i + 1, right);
}

impl BTree {
    fn new(t: usize) -> Self {
        BTree { t, root: BNode::default() }
    }

    // O(log n); okunan node sayısı ağacın yüksekliği kadar.
    fn has(&self, key: i32) -> bool {
        let mut n = &self.root;
        loop {
            match n.keys.binary_search(&key) {
                Ok(_) => return true,
                Err(_) if n.is_leaf() => return false,
                Err(i) => n = &n.children[i],
            }
        }
    }

    fn insert(&mut self, key: i32) -> bool {
        if self.has(key) {
            return false;
        }
        let (t, full) = (self.t, 2 * self.t - 1);
        if self.root.keys.len() == full {
            let old = std::mem::take(&mut self.root);
            self.root.children.push(old); // ağaç yalnızca buradan uzar
            split_child(&mut self.root, 0, t);
        }
        let mut n = &mut self.root;
        while !n.is_leaf() {
            let mut i = n.keys.partition_point(|&k| k < key);
            if n.children[i].keys.len() == full {
                split_child(n, i, t); // inmeden önce yer aç
                if key > n.keys[i] {
                    i += 1;
                }
            }
            n = &mut n.children[i];
        }
        let i = n.keys.partition_point(|&k| k < key);
        n.keys.insert(i, key);
        true
    }

    // Sıralı gezinme.
    fn keys(&self) -> Vec<i32> {
        fn walk(n: &BNode, out: &mut Vec<i32>) {
            if n.is_leaf() {
                out.extend(&n.keys);
                return;
            }
            for (i, c) in n.children.iter().enumerate() {
                walk(c, out);
                if let Some(&k) = n.keys.get(i) {
                    out.push(k);
                }
            }
        }
        let mut out = Vec::new();
        walk(&self.root, &mut out);
        out
    }

    fn height(&self) -> usize {
        let (mut h, mut n) = (1, &self.root);
        while !n.is_leaf() {
            h += 1;
            n = &n.children[0];
        }
        h
    }
}

// Bütün yapraklar aynı derinlikte mi ve anahtar sayıları kurala uyuyor mu?
fn is_valid(n: &BNode, t: usize, depth: usize, is_root: bool) -> bool {
    if n.keys.len() > 2 * t - 1 || (!is_root && n.keys.len() < t - 1) {
        return false;
    }
    if n.is_leaf() {
        return depth == 1;
    }
    n.children.len() == n.keys.len() + 1 && n.children.iter().all(|c| is_valid(c, t, depth - 1, false))
}

// --- deneme ---
fn main() {
    let mut b = BTree::new(2);
    for k in [10, 20, 5, 6, 12, 30, 7, 17] {
        b.insert(k);
    }
    assert_eq!(b.keys(), vec![5, 6, 7, 10, 12, 17, 20, 30]);
    assert!(b.has(12) && !b.has(13));
    assert!(!b.insert(12)); // tekrar yok

    for t in [2, 3, 50] {
        let mut big = BTree::new(t);
        for i in 0..5000 {
            big.insert((i * 7919) % 5000); // karışık sıra
        }
        assert!(is_valid(&big.root, t, big.height(), true));
        assert_eq!(big.keys(), (0..5000).collect::<Vec<_>>());
    }

    let mut wide = BTree::new(50);
    for i in 0..5000 {
        wide.insert(i);
    }
    assert!(wide.height() <= 3); // geniş node, alçak ağaç
    println!("tamam");
}
