use std::collections::VecDeque;

// Ring buffer queue: elemanlar yerinde kalır, baş ilerler.
// Rust'ın VecDeque'su tam olarak budur; burada içini görmek için yazıyoruz.
struct Queue<T> {
    buf: Vec<Option<T>>,
    head: usize,
    count: usize,
}

impl<T> Queue<T> {
    fn with_capacity(capacity: usize) -> Self {
        Queue { buf: (0..capacity.max(1)).map(|_| None).collect(), head: 0, count: 0 }
    }

    fn len(&self) -> usize {
        self.count
    }

    // O(1) ortalama
    fn enqueue(&mut self, x: T) {
        if self.count == self.buf.len() {
            self.grow();
        }
        let i = (self.head + self.count) % self.buf.len();
        self.buf[i] = Some(x);
        self.count += 1;
    }

    // O(1)
    fn dequeue(&mut self) -> Option<T> {
        if self.count == 0 {
            return None;
        }
        let x = self.buf[self.head].take();
        self.head = (self.head + 1) % self.buf.len();
        self.count -= 1;
        x
    }

    // Elemanları head'den başlayarak sırayla yeni Vec'in başına taşır.
    fn grow(&mut self) {
        let n = self.buf.len();
        let mut bigger: Vec<Option<T>> = (0..n * 2).map(|_| None).collect();
        for i in 0..self.count {
            bigger[i] = self.buf[(self.head + i) % n].take();
        }
        self.buf = bigger;
        self.head = 0;
    }
}

// --- deneme ---
fn main() {
    let mut q = Queue::with_capacity(4);
    q.enqueue("A");
    q.enqueue("B");
    q.enqueue("C");
    assert_eq!(q.dequeue(), Some("A"));
    q.enqueue("D");
    q.enqueue("E"); // halka başa döner
    assert_eq!(q.dequeue(), Some("B"));
    q.enqueue("F");
    q.enqueue("G"); // dolu: büyür, sıra korunmalı
    assert_eq!(q.len(), 5);
    let order: Vec<_> = std::iter::from_fn(|| q.dequeue()).collect();
    assert_eq!(order, vec!["C", "D", "E", "F", "G"]);
    assert_eq!(q.dequeue(), None);

    let mut big = Queue::with_capacity(1);
    for i in 0..1000 {
        big.enqueue(i);
    }
    for i in 0..1000 {
        assert_eq!(big.dequeue(), Some(i));
    }

    // Gerçek kodda: VecDeque aynı işi hazır yapar.
    let mut d: VecDeque<i32> = VecDeque::new();
    d.push_back(1);
    d.push_back(2);
    assert_eq!(d.pop_front(), Some(1));
    println!("tamam");
}
