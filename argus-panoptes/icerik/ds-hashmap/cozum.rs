use std::collections::HashMap;

// Separate chaining ile hash table. Anahtarlar metin.
struct HashTable<V> {
    buckets: Vec<Vec<(String, V)>>,
    size: usize,
}

// FNV-1a: basit ve iyi dağıtan bir metin hash'i (32 bit).
fn hash(key: &str) -> u32 {
    let mut h: u32 = 0x811c9dc5;
    for byte in key.bytes() {
        h ^= byte as u32;
        h = h.wrapping_mul(0x01000193);
    }
    h
}

impl<V: Clone> HashTable<V> {
    fn new(capacity: usize) -> Self {
        HashTable { buckets: (0..capacity).map(|_| Vec::new()).collect(), size: 0 }
    }

    fn index(&self, key: &str) -> usize {
        hash(key) as usize % self.buckets.len()
    }

    // Ortalama O(1)
    fn set(&mut self, key: &str, value: V) {
        let i = self.index(key);
        if let Some(entry) = self.buckets[i].iter_mut().find(|(k, _)| k == key) {
            entry.1 = value; // anahtar varsa değeri güncelle
            return;
        }
        self.buckets[i].push((key.to_string(), value));
        self.size += 1;
        if self.size as f64 / self.buckets.len() as f64 > 0.75 {
            self.rehash();
        }
    }

    // Ortalama O(1)
    fn get(&self, key: &str) -> Option<&V> {
        self.buckets[self.index(key)].iter().find(|(k, _)| k == key).map(|(_, v)| v)
    }

    // Ortalama O(1)
    fn delete(&mut self, key: &str) -> bool {
        let i = self.index(key);
        match self.buckets[i].iter().position(|(k, _)| k == key) {
            Some(j) => {
                self.buckets[i].swap_remove(j);
                self.size -= 1;
                true
            }
            None => false,
        }
    }

    // İki katına büyü ve her anahtarı yeni yuva sayısına göre yeniden yerleştir.
    fn rehash(&mut self) {
        let old = std::mem::take(&mut self.buckets);
        self.buckets = (0..old.len() * 2).map(|_| Vec::new()).collect();
        for (k, v) in old.into_iter().flatten() {
            let i = self.index(&k);
            self.buckets[i].push((k, v));
        }
    }
}

// HashMap ile Two Sum: O(n).
fn two_sum(nums: &[i32], target: i32) -> Option<(usize, usize)> {
    let mut seen: HashMap<i32, usize> = HashMap::new(); // değer → index
    for (i, &x) in nums.iter().enumerate() {
        if let Some(&j) = seen.get(&(target - x)) {
            return Some((j, i));
        }
        seen.insert(x, i);
    }
    None
}

// --- deneme ---
fn main() {
    let mut t = HashTable::new(4);
    t.set("elma", 3);
    t.set("armut", 5);
    t.set("kiraz", 8);
    t.set("elma", 4); // güncelleme, yeni eleman değil
    assert_eq!(t.size, 3);
    assert_eq!(t.get("elma"), Some(&4));
    assert_eq!(t.get("muz"), None);
    assert_eq!(t.buckets.len(), 4); // 3/4 = 0,75: eşik aşılmadı
    t.set("üzüm", 2);
    assert_eq!(t.buckets.len(), 8); // 4/4 > 0,75: iki katına büyüdü
    assert!(t.delete("armut"));
    assert_eq!(t.get("armut"), None);
    for i in 0..1000 {
        t.set(&format!("k{}", i), i);
    }
    for i in 0..1000 {
        assert_eq!(t.get(&format!("k{}", i)), Some(&i));
    }
    assert_eq!(t.size, 1003);

    assert_eq!(two_sum(&[2, 7, 11, 15], 9), Some((0, 1)));
    assert_eq!(two_sum(&[3, 2, 4], 6), Some((1, 2)));
    assert_eq!(two_sum(&[1, 2], 7), None);
    println!("tamam");
}
