type Tree = Option<Box<Node>>;

struct Node {
    val: i32,
    height: i32, // saklanmazsa her denge kontrolü O(n) olurdu
    left: Tree,
    right: Tree,
}

fn h(t: &Tree) -> i32 {
    t.as_ref().map_or(0, |n| n.height)
}

fn balance(n: &Node) -> i32 {
    h(&n.left) - h(&n.right)
}

fn update(n: &mut Node) {
    n.height = 1 + h(&n.left).max(h(&n.right));
}

// y'nin sol child'ı x yukarı çıkar. Yeni root'u döndürür.
fn rotate_right(mut y: Box<Node>) -> Box<Node> {
    let mut x = y.left.take().unwrap();
    y.left = x.right.take(); // arada kalan subtree
    update(&mut y); // önce aşağı inen
    x.right = Some(y);
    update(&mut x); // sonra yukarı çıkan
    x
}

fn rotate_left(mut x: Box<Node>) -> Box<Node> {
    let mut y = x.right.take().unwrap();
    x.right = y.left.take();
    update(&mut x);
    y.left = Some(x);
    update(&mut y);
    y
}

// Dört durumu düzeltir ve subtree'nin yeni root'unu döndürür.
fn rebalance(mut n: Box<Node>) -> Box<Node> {
    update(&mut n);
    if balance(&n) > 1 {
        if balance(n.left.as_ref().unwrap()) < 0 {
            n.left = n.left.take().map(rotate_left); // Sol-Sağ: önce düzleştir
        }
        return rotate_right(n);
    }
    if balance(&n) < -1 {
        if balance(n.right.as_ref().unwrap()) > 0 {
            n.right = n.right.take().map(rotate_right); // Sağ-Sol
        }
        return rotate_left(n);
    }
    n
}

// O(log n)
fn insert(t: Tree, v: i32) -> Tree {
    let Some(mut n) = t else {
        return Some(Box::new(Node { val: v, height: 1, left: None, right: None }));
    };
    if v < n.val {
        n.left = insert(n.left.take(), v);
    } else if v > n.val {
        n.right = insert(n.right.take(), v);
    }
    Some(rebalance(n))
}

// O(log n)
fn remove(t: Tree, v: i32) -> Tree {
    let mut n = t?;
    if v < n.val {
        n.left = remove(n.left.take(), v);
    } else if v > n.val {
        n.right = remove(n.right.take(), v);
    } else {
        match (n.left.take(), n.right.take()) {
            (None, right) => return right,
            (left, None) => return left,
            (left, Some(right)) => {
                let mut succ = &right;
                while let Some(l) = &succ.left {
                    succ = l;
                }
                n.val = succ.val;
                n.left = left;
                n.right = remove(Some(right), n.val);
            }
        }
    }
    Some(rebalance(n))
}

fn inorder(t: &Tree, out: &mut Vec<i32>) {
    if let Some(n) = t {
        inorder(&n.left, out);
        out.push(n.val);
        inorder(&n.right, out);
    }
}

fn is_balanced(t: &Tree) -> bool {
    t.as_ref().map_or(true, |n| balance(n).abs() <= 1 && is_balanced(&n.left) && is_balanced(&n.right))
}

// --- deneme: dersteki tablo ---
fn main() {
    let mut root: Tree = None;
    for v in [10, 20, 30, 40, 50, 25] {
        root = insert(root, v);
    }
    assert_eq!(root.as_ref().unwrap().val, 30);
    assert_eq!(h(&root), 3);
    let mut out = Vec::new();
    inorder(&root, &mut out);
    assert_eq!(out, vec![10, 20, 25, 30, 40, 50]);

    let mut zigzag: Tree = None;
    for v in [30, 10, 20] {
        zigzag = insert(zigzag, v);
    }
    assert_eq!(zigzag.unwrap().val, 20);

    let mut big: Tree = None;
    for i in 1..=1000 {
        big = insert(big, i); // sıralı girdi
    }
    assert!(h(&big) <= 14); // 1,44 × log2(1000)
    for i in (1..=1000).step_by(2) {
        big = remove(big, i);
        assert!(is_balanced(&big));
    }
    let mut rest = Vec::new();
    inorder(&big, &mut rest);
    assert_eq!(rest.len(), 500);
    println!("tamam");
}
