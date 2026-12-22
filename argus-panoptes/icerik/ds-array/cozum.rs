// Kapasitesi dolunca iki katına büyüyen array.
// Rust'ın Vec'i bunu zaten yapar; burada içini görmek için yazıyoruz.
// Boş yuvaları Option ile tutuyoruz, böylece unsafe koda gerek kalmıyor.
struct DynamicArray<T> {
    data: Vec<Option<T>>, // data.len() kapasitedir
    size: usize,
}

impl<T: Clone> DynamicArray<T> {
    fn with_capacity(capacity: usize) -> Self {
        DynamicArray { data: (0..capacity).map(|_| None).collect(), size: 0 }
    }

    fn len(&self) -> usize {
        self.size
    }

    fn capacity(&self) -> usize {
        self.data.len()
    }

    fn get(&self, i: usize) -> Option<&T> {
        if i < self.size { self.data[i].as_ref() } else { None }
    }

    // Ortalama O(1): çoğu zaman boş yuvaya yazar, ara sıra taşınır.
    fn push(&mut self, value: T) {
        if self.size == self.data.len() {
            self.grow();
        }
        self.data[self.size] = Some(value);
        self.size += 1;
    }

    // O(1): sondan siler, hiçbir şey kaydırmaz.
    fn pop(&mut self) -> Option<T> {
        if self.size == 0 {
            return None;
        }
        self.size -= 1;
        self.data[self.size].take()
    }

    // O(n): i'den sonraki her eleman bir sağa kayar.
    fn insert(&mut self, i: usize, value: T) {
        assert!(i <= self.size, "index {} sınır dışında", i);
        if self.size == self.data.len() {
            self.grow();
        }
        let mut j = self.size;
        while j > i {
            self.data[j] = self.data[j - 1].take();
            j -= 1;
        }
        self.data[i] = Some(value);
        self.size += 1;
    }

    // O(n): i'den sonraki her eleman bir sola kayar.
    fn remove_at(&mut self, i: usize) -> T {
        assert!(i < self.size, "index {} sınır dışında", i);
        let value = self.data[i].take().unwrap();
        for j in i..self.size - 1 {
            self.data[j] = self.data[j + 1].take();
        }
        self.size -= 1;
        value
    }

    fn grow(&mut self) {
        let new_capacity = (self.data.len() * 2).max(1);
        let mut bigger: Vec<Option<T>> = (0..new_capacity).map(|_| None).collect();
        for i in 0..self.size {
            bigger[i] = self.data[i].take();
        }
        self.data = bigger;
    }

    fn to_vec(&self) -> Vec<T> {
        self.data[..self.size].iter().map(|x| x.clone().unwrap()).collect()
    }
}

// --- deneme ---
fn main() {
    let mut a = DynamicArray::with_capacity(2);
    a.push("A");
    a.push("B");
    assert_eq!(a.capacity(), 2);
    a.push("C"); // dolu: 4'e büyür
    assert_eq!(a.capacity(), 4);
    assert_eq!(a.to_vec(), vec!["A", "B", "C"]);

    a.insert(0, "Z");
    assert_eq!(a.to_vec(), vec!["Z", "A", "B", "C"]);
    assert_eq!(a.remove_at(1), "A");
    assert_eq!(a.pop(), Some("C"));
    assert_eq!(a.to_vec(), vec!["Z", "B"]);
    assert_eq!(a.get(5), None);
    assert_eq!(a.len(), 2);

    let mut big = DynamicArray::with_capacity(1);
    for i in 0..17 {
        big.push(i);
    }
    assert_eq!(big.capacity(), 32);
    assert_eq!(big.get(16), Some(&16));
    println!("tamam");
}
