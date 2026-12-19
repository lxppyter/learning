use std::collections::HashMap;

// Hash map (anahtar → node index) + arena üzerinde doubly linked list.
// Node'lar bir Vec'te durur, işaretçi yerine index kullanılır (bkz. doubly linked list).
// 0 = HEAD, 1 = TAIL sentinel'leri; en yeni HEAD'in hemen arkasında.
const HEAD: usize = 0;
const TAIL: usize = 1;

struct Node<V> {
    key: i32,
    value: Option<V>,
    prev: usize,
    next: usize,
}

struct LRUCache<V> {
    capacity: usize,
    map: HashMap<i32, usize>,
    nodes: Vec<Node<V>>,
    free: Vec<usize>,
}

impl<V: Clone> LRUCache<V> {
    fn new(capacity: usize) -> Self {
        let nodes = vec![
            Node { key: -1, value: None, prev: HEAD, next: TAIL },
            Node { key: -1, value: None, prev: HEAD, next: TAIL },
        ];
        LRUCache { capacity, map: HashMap::new(), nodes, free: Vec::new() }
    }

    fn unlink(&mut self, i: usize) {
        let (p, n) = (self.nodes[i].prev, self.nodes[i].next);
        self.nodes[p].next = n;
        self.nodes[n].prev = p;
    }

    fn push_front(&mut self, i: usize) {
        let first = self.nodes[HEAD].next;
        self.nodes[i].prev = HEAD;
        self.nodes[i].next = first;
        self.nodes[first].prev = i;
        self.nodes[HEAD].next = i;
    }

    // O(1): bul ve en öne taşı. Okumak da kullanmaktır.
    fn get(&mut self, key: i32) -> Option<V> {
        let i = *self.map.get(&key)?;
        self.unlink(i);
        self.push_front(i);
        self.nodes[i].value.clone()
    }

    // O(1): ekle ya da güncelle; yer yoksa sondakini at.
    fn put(&mut self, key: i32, value: V) {
        if self.capacity == 0 {
            return;
        }
        if let Some(&i) = self.map.get(&key) {
            self.nodes[i].value = Some(value);
            self.unlink(i);
            self.push_front(i);
            return;
        }
        let node = Node { key, value: Some(value), prev: HEAD, next: TAIL };
        let i = match self.free.pop() {
            Some(slot) => {
                self.nodes[slot] = node;
                slot
            }
            None => {
                self.nodes.push(node);
                self.nodes.len() - 1
            }
        };
        self.map.insert(key, i);
        self.push_front(i);
        if self.map.len() > self.capacity {
            let oldest = self.nodes[TAIL].prev;
            self.unlink(oldest);
            self.map.remove(&self.nodes[oldest].key); // node anahtarını bu yüzden taşıyor
            self.nodes[oldest].value = None;
            self.free.push(oldest);
        }
    }

    fn keys(&self) -> Vec<i32> {
        let mut out = Vec::new();
        let mut i = self.nodes[HEAD].next;
        while i != TAIL {
            out.push(self.nodes[i].key);
            i = self.nodes[i].next;
        }
        out
    }
}

// --- deneme: dersteki tablo ---
fn main() {
    let mut c = LRUCache::new(2);
    c.put(1, "A");
    c.put(2, "B");
    assert_eq!(c.get(1), Some("A"));
    c.put(3, "C"); // 2 atılır
    assert_eq!(c.get(2), None);
    c.put(4, "D"); // 1 atılır
    assert_eq!(c.get(1), None);
    assert_eq!(c.get(3), Some("C"));
    assert_eq!(c.keys(), vec![3, 4]);

    c.put(4, "D2"); // güncelleme: boyut artmaz
    assert_eq!(c.keys(), vec![4, 3]);
    assert_eq!(c.get(4), Some("D2"));

    let mut zero: LRUCache<i32> = LRUCache::new(0);
    zero.put(1, 1);
    assert_eq!(zero.get(1), None);
    println!("tamam");
}
