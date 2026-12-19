use std::collections::VecDeque;

// Her node iki child'ının sahibidir; boş child None.
#[derive(Debug)]
struct TreeNode {
    val: i32,
    left: Option<Box<TreeNode>>,
    right: Option<Box<TreeNode>>,
}

type Tree = Option<Box<TreeNode>>;

fn node(val: i32) -> Box<TreeNode> {
    Box::new(TreeNode { val, left: None, right: None })
}

// Seviye seviye yazılmış listeden tree kurar. Rust'ta queue'da &mut tutmak zor
// olduğu için önce her değerin node'unu kurup, sonra child'ları sondan başa bağlıyoruz.
fn from_level_order(values: &[Option<i32>]) -> Tree {
    if values.is_empty() || values[0].is_none() {
        return None;
    }
    // Her node'un array'deki child index'lerini bul (null'lar child almaz).
    let mut children: Vec<(Option<usize>, Option<usize>)> = vec![(None, None); values.len()];
    let mut parents = VecDeque::from([0usize]);
    let mut i = 1;
    while i < values.len() {
        let p = parents.pop_front().unwrap();
        for side in 0..2 {
            if i < values.len() {
                if values[i].is_some() {
                    if side == 0 { children[p].0 = Some(i) } else { children[p].1 = Some(i) }
                    parents.push_back(i);
                }
                i += 1;
            }
        }
    }
    fn build(i: usize, values: &[Option<i32>], ch: &[(Option<usize>, Option<usize>)]) -> Box<TreeNode> {
        let mut n = node(values[i].unwrap());
        n.left = ch[i].0.map(|c| build(c, values, ch));
        n.right = ch[i].1.map(|c| build(c, values, ch));
        n
    }
    Some(build(0, values, &children))
}

// O(n): her node bir kez.
fn size(t: &Tree) -> usize {
    match t {
        None => 0,
        Some(n) => 1 + size(&n.left) + size(&n.right),
    }
}

// Root'tan en uzak leaf'e kadar node sayısı. Boş tree 0.
fn height(t: &Tree) -> usize {
    match t {
        None => 0,
        Some(n) => 1 + height(&n.left).max(height(&n.right)),
    }
}

fn count_leaves(t: &Tree) -> usize {
    match t {
        None => 0,
        Some(n) if n.left.is_none() && n.right.is_none() => 1,
        Some(n) => count_leaves(&n.left) + count_leaves(&n.right),
    }
}

// Tree'yi yerinde aynalar: her node'da sol ve sağ yer değiştirir.
fn mirror(t: &mut Tree) {
    if let Some(n) = t {
        std::mem::swap(&mut n.left, &mut n.right);
        mirror(&mut n.left);
        mirror(&mut n.right);
    }
}

// Test için: tree'yi tekrar seviye seviye listeye çevirir, sondaki None'ları atar.
fn to_level_order(root: &Tree) -> Vec<Option<i32>> {
    let mut out = Vec::new();
    let mut queue: VecDeque<&Tree> = VecDeque::from([root]);
    while let Some(t) = queue.pop_front() {
        match t {
            None => out.push(None),
            Some(n) => {
                out.push(Some(n.val));
                queue.push_back(&n.left);
                queue.push_back(&n.right);
            }
        }
    }
    while out.last() == Some(&None) {
        out.pop();
    }
    out
}

// --- deneme ---
fn main() {
    let mut t = from_level_order(&[Some(1), Some(2), Some(3), Some(4), Some(5), None, Some(6)]);
    assert_eq!(size(&t), 6);
    assert_eq!(height(&t), 3);
    assert_eq!(count_leaves(&t), 3);
    mirror(&mut t);
    assert_eq!(to_level_order(&t), vec![Some(1), Some(3), Some(2), Some(6), None, Some(5), Some(4)]);

    let chain = from_level_order(&[Some(1), None, Some(2), None, Some(3)]);
    assert_eq!(height(&chain), 3);
    assert_eq!(size(&None), 0);
    assert_eq!(height(&None), 0);
    println!("tamam");
}
