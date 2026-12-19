use std::cmp::Ordering;

type Tree = Option<Box<Node>>;

struct Node {
    value: i32,
    left: Tree,
    right: Tree,
}

fn insert(tree: &mut Tree, value: i32) {
    match tree {
        None => *tree = Some(Box::new(Node { value, left: None, right: None })),
        Some(node) if value < node.value => insert(&mut node.left, value),
        Some(node) if value > node.value => insert(&mut node.right, value),
        Some(_) => {}
    }
}

fn tree(values: &[i32]) -> Tree {
    let mut root = None;
    for &value in values {
        insert(&mut root, value);
    }
    root
}

// Binary search tree'yi küçükten büyüğe, istendikçe verir.
// next ortalama O(1), bellek O(yükseklik)
struct TreeIterator<'a> {
    stack: Vec<&'a Node>, // sırasını bekleyenler, en küçüğü tepede
}

impl<'a> TreeIterator<'a> {
    fn new(root: &'a Tree) -> Self {
        let mut it = TreeIterator { stack: Vec::new() };
        it.push_left(root);
        it
    }

    fn push_left(&mut self, mut tree: &'a Tree) {
        while let Some(node) = tree {
            self.stack.push(node);
            tree = &node.left;
        }
    }
}

impl Iterator for TreeIterator<'_> {
    type Item = i32;

    fn next(&mut self) -> Option<i32> {
        let node = self.stack.pop()?;
        self.push_left(&node.right);
        Some(node.value)
    }
}

// İki tree'de birden bulunan en küçük değer. Bulunca durur.
fn first_common(a: &Tree, b: &Tree) -> Option<i32> {
    let (mut first, mut second) = (TreeIterator::new(a), TreeIterator::new(b));
    let (mut x, mut y) = (first.next()?, second.next()?);
    loop {
        match x.cmp(&y) {
            Ordering::Equal => return Some(x),
            Ordering::Less => x = first.next()?, // küçük olan ilerler; bittiyse None döner
            Ordering::Greater => y = second.next()?,
        }
    }
}

// --- deneme ---
fn main() {
    let shop = tree(&[5, 2, 8, 1, 3, 9]);
    assert_eq!(TreeIterator::new(&shop).collect::<Vec<_>>(), vec![1, 2, 3, 5, 8, 9]);
    assert_eq!(TreeIterator::new(&None).next(), None);

    let mut it = TreeIterator::new(&shop);
    assert_eq!(it.next(), Some(1)); // istediğin yerde durabilirsin
    assert_eq!(it.next(), Some(2));

    assert_eq!(first_common(&shop, &tree(&[7, 4, 8, 10])), Some(8));
    assert_eq!(first_common(&shop, &tree(&[4, 6])), None);
    assert_eq!(first_common(&shop, &None), None);
    println!("tamam");
}
