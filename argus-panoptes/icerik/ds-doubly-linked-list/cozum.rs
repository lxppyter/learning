// Doubly linked list, güvenli Rust ile.
// Her node'un iki neighbor'ı olduğu için sahiplik bir tree gibi değil, döngü gibidir;
// Box ile kurulamaz. Yaygın çözüm node'ları bir Vec'te (arena) tutmak ve
// pointer yerine index kullanmaktır. 0 ve 1 numaralı yuvalar sentinel'lerdir.
const HEAD: usize = 0;
const TAIL: usize = 1;

struct Node<T> {
    value: Option<T>, // sentinel'lerde None
    prev: usize,
    next: usize,
}

struct DoublyLinkedList<T> {
    nodes: Vec<Node<T>>,
    free: Vec<usize>, // çıkarılan node'ların yeniden kullanılacak yuvaları
    size: usize,
}

impl<T: Clone> DoublyLinkedList<T> {
    fn new() -> Self {
        let nodes = vec![
            Node { value: None, prev: HEAD, next: TAIL },
            Node { value: None, prev: HEAD, next: TAIL },
        ];
        DoublyLinkedList { nodes, free: Vec::new(), size: 0 }
    }

    // a ile a.next arasına ekler ve yeni node'un index'ini döndürür.
    fn insert_after(&mut self, a: usize, value: T) -> usize {
        let b = self.nodes[a].next;
        let node = Node { value: Some(value), prev: a, next: b };
        let x = match self.free.pop() {
            Some(slot) => {
                self.nodes[slot] = node;
                slot
            }
            None => {
                self.nodes.push(node);
                self.nodes.len() - 1
            }
        };
        self.nodes[a].next = x;
        self.nodes[b].prev = x;
        self.size += 1;
        x
    }

    fn push_front(&mut self, value: T) -> usize {
        self.insert_after(HEAD, value)
    }

    fn push_back(&mut self, value: T) -> usize {
        let last = self.nodes[TAIL].prev;
        self.insert_after(last, value)
    }

    // O(1): node öncekini bildiği için yürümeye gerek yok.
    fn remove(&mut self, x: usize) -> T {
        let (p, n) = (self.nodes[x].prev, self.nodes[x].next);
        self.nodes[p].next = n;
        self.nodes[n].prev = p;
        self.free.push(x);
        self.size -= 1;
        self.nodes[x].value.take().expect("node zaten çıkarılmış")
    }

    fn pop_front(&mut self) -> Option<T> {
        if self.size == 0 { None } else { Some(self.remove(self.nodes[HEAD].next)) }
    }

    fn pop_back(&mut self) -> Option<T> {
        if self.size == 0 { None } else { Some(self.remove(self.nodes[TAIL].prev)) }
    }

    fn to_vec(&self) -> Vec<T> {
        let mut out = Vec::new();
        let mut i = self.nodes[HEAD].next;
        while i != TAIL {
            out.push(self.nodes[i].value.clone().unwrap());
            i = self.nodes[i].next;
        }
        out
    }

    fn to_vec_reversed(&self) -> Vec<T> {
        let mut out = Vec::new();
        let mut i = self.nodes[TAIL].prev;
        while i != HEAD {
            out.push(self.nodes[i].value.clone().unwrap());
            i = self.nodes[i].prev;
        }
        out
    }
}

// --- deneme ---
fn main() {
    let mut list = DoublyLinkedList::new();
    list.push_back("B");
    let c = list.push_back("C");
    list.push_front("A");
    assert_eq!(list.to_vec(), vec!["A", "B", "C"]);
    assert_eq!(list.to_vec_reversed(), vec!["C", "B", "A"]); // geri yön de sağlam mı?

    assert_eq!(list.remove(c), "C"); // elimizdeki node'u O(1)'de çıkar
    assert_eq!(list.to_vec(), vec!["A", "B"]);
    assert_eq!(list.to_vec_reversed(), vec!["B", "A"]);

    assert_eq!(list.pop_back(), Some("B"));
    assert_eq!(list.pop_front(), Some("A"));
    assert_eq!(list.pop_front(), None);
    assert_eq!(list.size, 0);
    println!("tamam");
}
