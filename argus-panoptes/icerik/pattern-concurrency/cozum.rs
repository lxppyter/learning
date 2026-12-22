use std::collections::{HashMap, VecDeque};
use std::sync::{Condvar, Mutex};
use std::thread;

#[derive(Default)]
struct Seats {
    owners: Mutex<HashMap<u32, String>>, // veriye yalnızca lock alarak ulaşılır
}

impl Seats {
    // Koltuk boşsa satar. Bakmak ve yazmak aynı lock'un içinde
    fn book(&self, seat: u32, person: &str) -> bool {
        let mut owners = self.owners.lock().unwrap();
        if owners.contains_key(&seat) {
            return false;
        }
        owners.insert(seat, person.to_string());
        true
    } // lock burada kendiliğinden bırakılır
}

// Doluyken koyanı, boşken alanı bekleten queue
struct BoundedQueue<T> {
    items: Mutex<VecDeque<T>>,
    changed: Condvar,
    capacity: usize,
}

impl<T> BoundedQueue<T> {
    fn new(capacity: usize) -> Self {
        Self { items: Mutex::new(VecDeque::new()), changed: Condvar::new(), capacity }
    }

    // Koyduktan sonraki eleman sayısını döndürür
    fn put(&self, item: T) -> usize {
        let mut items = self.items.lock().unwrap();
        while items.len() == self.capacity {
            items = self.changed.wait(items).unwrap(); // lock'u bırakıp uyur
        }
        items.push_back(item);
        self.changed.notify_all();
        items.len()
    }

    fn take(&self) -> T {
        let mut items = self.items.lock().unwrap();
        loop {
            if let Some(item) = items.pop_front() {
                self.changed.notify_all();
                return item;
            }
            items = self.changed.wait(items).unwrap(); // uyanınca yeniden bak
        }
    }
}

// --- deneme ---
fn main() {
    // 8 kişi aynı 100 koltuğu almaya çalışıyor: her koltuk bir kez satılmalı
    let seats = Seats::default();
    let sold: usize = thread::scope(|s| {
        let buyers: Vec<_> = (0..8)
            .map(|p| {
                let seats = &seats;
                s.spawn(move || (0..100).filter(|&seat| seats.book(seat, &format!("{p}"))).count())
            })
            .collect();
        buyers.into_iter().map(|b| b.join().unwrap()).sum()
    });
    assert_eq!(sold, 100);

    // 3 producer 1'den 1000'e kadar koyuyor, 2 consumer alıyor
    let queue = BoundedQueue::new(5);
    let total: u64 = thread::scope(|s| {
        for _ in 0..3 {
            s.spawn(|| (1..=1000).for_each(|i| assert!(queue.put(i) <= 5)));
        }
        let consumers: Vec<_> = (0..2)
            .map(|_| s.spawn(|| (0..1500).map(|_| queue.take()).sum::<u64>()))
            .collect();
        consumers.into_iter().map(|c| c.join().unwrap()).sum()
    });
    assert_eq!(total, 3 * 500_500);
    println!("tamam");
}
