// Node'lar bir Vec'te durur ve birbirini index ile gösterir (bkz. doubly linked list).
// 0 numaralı node baştır.
const MAX_LEVEL: usize = 16;
const HEAD: usize = 0;

struct SkipNode {
    val: i64,
    next: Vec<Option<usize>>, // next[k]: k'inci kattaki sağ neighbor
}

struct SkipList {
    nodes: Vec<SkipNode>,
    levels: usize,
    seed: u32,
}

impl SkipList {
    fn new() -> Self {
        let head = SkipNode { val: i64::MIN, next: vec![None; MAX_LEVEL] };
        SkipList { nodes: vec![head], levels: 1, seed: 2463534242 }
    }

    // xorshift: her çalıştırmada aynı array'i veren basit rastgele sayı üreteci.
    fn coin(&mut self) -> bool {
        self.seed ^= self.seed << 13;
        self.seed ^= self.seed >> 17;
        self.seed ^= self.seed << 5;
        self.seed & 0x10000 != 0
    }

    // Her katta val'den küçük olan son node'u bulur. Ortalama O(log n).
    fn find_prev(&self, val: i64) -> [usize; MAX_LEVEL] {
        let mut update = [HEAD; MAX_LEVEL];
        let mut n = HEAD;
        for k in (0..self.levels).rev() {
            while let Some(r) = self.nodes[n].next[k] {
                if self.nodes[r].val >= val {
                    break;
                }
                n = r;
            }
            update[k] = n; // bu kattan aşağı iniyoruz
        }
        update
    }

    // val kat 0'da varsa index'i.
    fn at(&self, update: &[usize; MAX_LEVEL], val: i64) -> Option<usize> {
        self.nodes[update[0]].next[0].filter(|&i| self.nodes[i].val == val)
    }

    fn has(&self, val: i64) -> bool {
        self.at(&self.find_prev(val), val).is_some()
    }

    fn insert(&mut self, val: i64) -> bool {
        let update = self.find_prev(val);
        if self.at(&update, val).is_some() {
            return false;
        }
        let mut levels = 1;
        while levels < MAX_LEVEL && self.coin() {
            levels += 1; // yazı gelene kadar yukarı
        }
        self.levels = self.levels.max(levels);
        let next = (0..levels).map(|k| self.nodes[update[k]].next[k]).collect();
        let i = self.nodes.len();
        self.nodes.push(SkipNode { val, next });
        for k in 0..levels {
            self.nodes[update[k]].next[k] = Some(i);
        }
        true
    }

    // Silinen node listeden kopar; Vec'teki yuvası sadelik için geri kullanılmıyor.
    fn remove(&mut self, val: i64) -> bool {
        let update = self.find_prev(val);
        let Some(i) = self.at(&update, val) else { return false };
        for k in 0..self.nodes[i].next.len() {
            let after = self.nodes[i].next[k];
            self.nodes[update[k]].next[k] = after;
        }
        while self.levels > 1 && self.nodes[HEAD].next[self.levels - 1].is_none() {
            self.levels -= 1;
        }
        true
    }

    // lo ≤ değer ≤ hi: başlangıcı bul, kat 0'da sağa yürü. O(log n + k)
    fn range(&self, lo: i64, hi: i64) -> Vec<i64> {
        let mut out = Vec::new();
        let mut cur = self.nodes[self.find_prev(lo)[0]].next[0];
        while let Some(i) = cur {
            if self.nodes[i].val > hi {
                break;
            }
            out.push(self.nodes[i].val);
            cur = self.nodes[i].next[0];
        }
        out
    }
}

// --- deneme ---
fn main() {
    let mut s = SkipList::new();
    for v in [17, 3, 25, 9, 6, 26, 12, 19] {
        s.insert(v);
    }
    assert_eq!(s.range(0, 100), vec![3, 6, 9, 12, 17, 19, 25, 26]);
    assert!(s.has(19) && !s.has(20));
    assert!(!s.insert(19)); // tekrar yok
    assert_eq!(s.range(9, 19), vec![9, 12, 17, 19]);
    assert!(s.remove(17));
    assert!(!s.remove(17));
    assert_eq!(s.range(9, 19), vec![9, 12, 19]);

    let mut big = SkipList::new();
    for i in 0..10_000 {
        big.insert(i); // sıralı girdi sorun değil
    }
    for i in (0..10_000).step_by(2) {
        assert!(big.remove(i));
    }
    assert_eq!(big.range(0, 10_000).len(), 5000);
    assert!(big.has(4001) && !big.has(4000));
    println!("tamam");
}
