// Tekrar eden değerleri kabul etmeyen binary search tree.
type Tree = Option<Box<Node>>;

struct Node {
    val: i32,
    left: Tree,
    right: Tree,
}

#[derive(Default)]
struct BST {
    root: Tree,
}

impl BST {
    // O(h): her adımda bir alt ağaç elenir.
    fn has(&self, v: i32) -> bool {
        let mut cur = &self.root;
        while let Some(n) = cur {
            if v == n.val {
                return true;
            }
            cur = if v < n.val { &n.left } else { &n.right };
        }
        false
    }

    // O(h): aramayı yap, düştüğün boş yere koy.
    fn insert(&mut self, v: i32) {
        let mut cur = &mut self.root;
        while let Some(n) = cur {
            if v == n.val {
                return;
            }
            cur = if v < n.val { &mut n.left } else { &mut n.right };
        }
        *cur = Some(Box::new(Node { val: v, left: None, right: None }));
    }

    // O(h): yaprak, tek çocuk ve iki çocuk durumları.
    fn delete(&mut self, v: i32) {
        self.root = delete_at(self.root.take(), v);
    }

    // Inorder: sol, kendim, sağ → küçükten büyüğe.
    fn inorder(&self) -> Vec<i32> {
        fn walk(t: &Tree, out: &mut Vec<i32>) {
            if let Some(n) = t {
                walk(&n.left, out);
                out.push(n.val);
                walk(&n.right, out);
            }
        }
        let mut out = Vec::new();
        walk(&self.root, &mut out);
        out
    }
}

fn delete_at(t: Tree, v: i32) -> Tree {
    let mut n = t?;
    if v < n.val {
        n.left = delete_at(n.left.take(), v);
    } else if v > n.val {
        n.right = delete_at(n.right.take(), v);
    } else {
        match (n.left.take(), n.right.take()) {
            (None, right) => return right, // yaprak ya da yalnız sağ çocuk
            (left, None) => return left,   // yalnız sol çocuk
            (left, Some(right)) => {
                // iki çocuk: sağ alt ağacın en küçüğü
                let mut succ = &right;
                while let Some(l) = &succ.left {
                    succ = l;
                }
                n.val = succ.val;
                n.left = left;
                n.right = delete_at(Some(right), n.val);
            }
        }
    }
    Some(n)
}

fn height(t: &Tree) -> usize {
    match t {
        None => 0,
        Some(n) => 1 + height(&n.left).max(height(&n.right)),
    }
}

// Sınırları aşağı taşıyarak doğrular: her node atalarından gelen aralıkta olmalı.
fn is_valid_bst(t: &Tree, lo: i64, hi: i64) -> bool {
    match t {
        None => true,
        Some(n) => {
            let v = n.val as i64;
            lo < v && v < hi && is_valid_bst(&n.left, lo, v) && is_valid_bst(&n.right, v, hi)
        }
    }
}

// --- deneme ---
fn main() {
    let mut t = BST::default();
    for v in [8, 3, 10, 1, 6, 14, 4, 7, 13] {
        t.insert(v);
    }
    assert_eq!(t.inorder(), vec![1, 3, 4, 6, 7, 8, 10, 13, 14]);
    assert!(t.has(7) && !t.has(5));
    assert!(is_valid_bst(&t.root, i64::MIN, i64::MAX));

    t.delete(3); // iki çocuk: yerine 4 geçer
    assert_eq!(t.root.as_ref().unwrap().left.as_ref().unwrap().val, 4);
    t.delete(14); // tek çocuk
    t.delete(1); // yaprak
    assert_eq!(t.inorder(), vec![4, 6, 7, 8, 10, 13]);
    assert!(is_valid_bst(&t.root, i64::MIN, i64::MAX));

    // Yalnızca çocuklara bakan doğrulama bunu kaçırır: 4, 5'in sağ alt ağacında ama 5'ten küçük.
    let leaf = |v| Some(Box::new(Node { val: v, left: None, right: None }));
    let bad: Tree = Some(Box::new(Node {
        val: 5,
        left: None,
        right: Some(Box::new(Node { val: 6, left: leaf(4), right: None })),
    }));
    assert!(!is_valid_bst(&bad, i64::MIN, i64::MAX));

    let mut s = BST::default();
    for i in 1..=5 {
        s.insert(i);
    }
    assert_eq!(height(&s.root), 5); // sıralı girdi: zincir
    println!("tamam");
}
