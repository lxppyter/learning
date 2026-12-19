struct Item {
    name: &'static str,
    weight: usize,
    value: u32,
}

// En değerli seçimin eşyaları. O(n · kapasite) süre ve alan
fn pack(items: &[Item], capacity: usize) -> Vec<&'static str> {
    // f[i][w]: ilk i eşyayla, w kapasitede en yüksek değer
    let mut f = vec![vec![0; capacity + 1]];
    for (i, item) in items.iter().enumerate() {
        let mut row = f[i].clone(); // bırakırsak: üst satırın aynısı
        for w in item.weight..=capacity {
            row[w] = row[w].max(item.value + f[i][w - item.weight]);
        }
        f.push(row);
    }

    // Geriye: değer üst satırdan farklıysa eşya alınmıştır.
    let (mut chosen, mut w) = (Vec::new(), capacity);
    for (i, item) in items.iter().enumerate().rev() {
        if f[i + 1][w] != f[i][w] {
            chosen.push(item.name);
            w -= item.weight;
        }
    }
    chosen.reverse();
    chosen
}

// Yalnızca en yüksek değer: tek satır, O(kapasite) alan
fn best_value(items: &[Item], capacity: usize) -> u32 {
    let mut f = vec![0; capacity + 1];
    for item in items {
        // Büyükten küçüğe: f[w - item.weight] hâlâ bu eşyasız hâli.
        for w in (item.weight..=capacity).rev() {
            f[w] = f[w].max(item.value + f[w - item.weight]);
        }
    }
    f[capacity]
}

// Sayılar toplamları eşit iki gruba ayrılabilir mi?
fn can_split(nums: &[usize]) -> bool {
    let total: usize = nums.iter().sum();
    if total % 2 != 0 {
        return false;
    }
    let half = total / 2;
    let mut reach = vec![false; half + 1]; // hangi toplamlar kurulabilir?
    reach[0] = true;
    for &x in nums {
        for s in (x..=half).rev() {
            reach[s] = reach[s] || reach[s - x];
        }
    }
    reach[half]
}

// --- deneme ---
fn main() {
    let bag = [
        Item { name: "çadır", weight: 4, value: 7 },
        Item { name: "tulum", weight: 3, value: 5 },
        Item { name: "ocak", weight: 3, value: 5 },
        Item { name: "lamba", weight: 1, value: 1 },
    ];
    assert_eq!(pack(&bag, 6), vec!["tulum", "ocak"]);
    assert!(pack(&bag, 0).is_empty());
    assert_eq!(best_value(&bag, 6), 10); // kilosu en değerli olandan başlasaydık 8
    assert_eq!(best_value(&bag, 7), 12);
    assert_eq!(best_value(&bag[1..2], 6), 5); // aynı tulum iki kez alınmaz

    assert!(can_split(&[1, 5, 11, 5])); // 11 ve 1 + 5 + 5
    assert!(!can_split(&[1, 2, 5]));
    println!("tamam");
}
