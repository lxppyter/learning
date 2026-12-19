// Tek yönlü linked list. Her node bir sonrakinin sahibidir (Box).
// Güvenli Rust'ta tail'e ikinci bir işaretçi tutmak sahiplik kurallarına takılır,
// bu yüzden push_back sona kadar yürür: O(n). Diğer dillerdeki tail hilesi
// Rust'ta Rc<RefCell<..>> ya da unsafe kod gerektirir.
struct Node<T> {
    value: T,
    next: Option<Box<Node<T>>>,
}

struct LinkedList<T> {
    head: Option<Box<Node<T>>>,
    size: usize,
}

impl<T: PartialEq + Clone> LinkedList<T> {
    fn new() -> Self {
        LinkedList { head: None, size: 0 }
    }

    // O(1)
    fn push_front(&mut self, value: T) {
        let old = self.head.take();
        self.head = Some(Box::new(Node { value, next: old }));
        self.size += 1;
    }

    // O(n): sona kadar yürür.
    fn push_back(&mut self, value: T) {
        let mut cur = &mut self.head;
        while let Some(node) = cur {
            cur = &mut node.next;
        }
        *cur = Some(Box::new(Node { value, next: None }));
        self.size += 1;
    }

    // O(1)
    fn pop_front(&mut self) -> Option<T> {
        self.head.take().map(|node| {
            self.head = node.next;
            self.size -= 1;
            node.value
        })
    }

    // O(n): değeri bulmak için baştan yürür.
    fn remove(&mut self, value: &T) -> bool {
        let mut cur = &mut self.head;
        loop {
            match cur {
                None => return false,
                Some(node) if node.value == *value => {
                    *cur = node.next.take();
                    self.size -= 1;
                    return true;
                }
                Some(node) => cur = &mut node.next,
            }
        }
    }

    // O(n) zaman, O(1) alan: her okun yönünü çevirir.
    fn reverse(&mut self) {
        let mut prev: Option<Box<Node<T>>> = None;
        let mut cur = self.head.take();
        while let Some(mut node) = cur {
            cur = node.next.take(); // önce sakla, sonra çevir
            node.next = prev;
            prev = Some(node);
        }
        self.head = prev;
    }

    fn to_vec(&self) -> Vec<T> {
        let mut out = Vec::new();
        let mut cur = &self.head;
        while let Some(node) = cur {
            out.push(node.value.clone());
            cur = &node.next;
        }
        out
    }
}

// --- deneme ---
fn main() {
    let mut list = LinkedList::new();
    list.push_back(2);
    list.push_back(3);
    list.push_front(1);
    assert_eq!(list.to_vec(), vec![1, 2, 3]);

    list.reverse();
    assert_eq!(list.to_vec(), vec![3, 2, 1]);

    assert!(list.remove(&1));
    list.push_back(9);
    assert_eq!(list.to_vec(), vec![3, 2, 9]);
    assert!(!list.remove(&42));

    assert_eq!(list.pop_front(), Some(3));
    assert_eq!(list.pop_front(), Some(2));
    assert_eq!(list.pop_front(), Some(9));
    assert_eq!(list.pop_front(), None);
    assert_eq!(list.size, 0);
    println!("tamam");
}
