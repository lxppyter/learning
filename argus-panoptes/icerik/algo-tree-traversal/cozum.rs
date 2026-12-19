struct Node {
    val: i32,
    left: Option<Box<Node>>,
    right: Option<Box<Node>>,
}

type Tree = Option<Box<Node>>;

fn preorder(t: &Tree, out: &mut Vec<i32>) {
    if let Some(n) = t {
        out.push(n.val);
        preorder(&n.left, out);
        preorder(&n.right, out);
    }
}

fn inorder(t: &Tree, out: &mut Vec<i32>) {
    if let Some(n) = t {
        inorder(&n.left, out);
        out.push(n.val);
        inorder(&n.right, out);
    }
}

fn postorder(t: &Tree, out: &mut Vec<i32>) {
    if let Some(n) = t {
        postorder(&n.left, out);
        postorder(&n.right, out);
        out.push(n.val);
    }
}

// Recursion yok: kendi stack'imizle.
fn inorder_iterative(t: &Tree) -> Vec<i32> {
    let (mut out, mut stack, mut cur) = (Vec::new(), Vec::new(), t.as_deref());
    loop {
        while let Some(n) = cur {
            stack.push(n); // gidebildiğin kadar sola
            cur = n.left.as_deref();
        }
        let Some(n) = stack.pop() else { return out };
        out.push(n.val);
        cur = n.right.as_deref();
    }
}

// Katları ayrı ayrı döndürür.
fn level_order(t: &Tree) -> Vec<Vec<i32>> {
    let mut levels = Vec::new();
    let mut level: Vec<&Node> = t.as_deref().into_iter().collect();
    while !level.is_empty() {
        levels.push(level.iter().map(|n| n.val).collect());
        level = level.iter().flat_map(|n| [n.left.as_deref(), n.right.as_deref()]).flatten().collect();
    }
    levels
}

// --- deneme ---
fn node(val: i32, left: Tree, right: Tree) -> Tree {
    Some(Box::new(Node { val, left, right }))
}

fn collect(walk: fn(&Tree, &mut Vec<i32>), t: &Tree) -> Vec<i32> {
    let mut out = Vec::new();
    walk(t, &mut out);
    out
}

fn main() {
    let leaf = |v| node(v, None, None);
    let root = node(4, node(2, leaf(1), leaf(3)), node(6, leaf(5), leaf(7)));
    assert_eq!(collect(preorder, &root), [4, 2, 1, 3, 6, 5, 7]);
    assert_eq!(collect(inorder, &root), [1, 2, 3, 4, 5, 6, 7]);
    assert_eq!(collect(postorder, &root), [1, 3, 2, 5, 7, 6, 4]);
    assert_eq!(inorder_iterative(&root), [1, 2, 3, 4, 5, 6, 7]);
    assert_eq!(level_order(&root), vec![vec![4], vec![2, 6], vec![1, 3, 5, 7]]);
    assert!(level_order(&None).is_empty());
    assert!(inorder_iterative(&None).is_empty());

    let mut chain: Tree = None;
    for i in (1..=10_000).rev() {
        chain = node(i, None, chain);
    }
    assert_eq!(inorder_iterative(&chain), (1..=10_000).collect::<Vec<_>>());
    println!("tamam");
}
