// Rust'ta Box ile kurulan bir liste cycle içeremez: her node'un tek sahibi vardır.
// Bu yüzden yol, "i'den sonra next[i]" diyen bir array olarak veriliyor; None yolun sonu.
type Path = [Option<usize>];

// Cycle'ın başladığı yer; cycle yoksa None. O(n) süre, O(1) alan
fn cycle_start(next: &Path, start: usize) -> Option<usize> {
    let (mut slow, mut fast) = (start, start);
    loop {
        slow = next[slow]?; // yol biterse ? ile None döner: cycle yok
        fast = next[next[fast]?]?;
        if slow == fast {
            break; // cycle var; girişini bul
        }
    }
    let mut p = start;
    while p != slow {
        p = next[p]?;
        slow = next[slow]?;
    }
    Some(p)
}

// Ortadaki yer; çift uzunlukta ikinci orta. acyclic yol ister.
fn middle(next: &Path, start: usize) -> usize {
    let (mut slow, mut fast) = (start, start);
    while let Some(one) = next[fast] {
        slow = next[slow].unwrap(); // yavaş, hızlının geçtiği yerden gider
        match next[one] {
            Some(two) => fast = two,
            None => break,
        }
    }
    slow
}

// Rakam kareleri toplamı 1'e ulaşıyor mu? Liste yok, ama yol var.
fn is_happy(n: u32) -> bool {
    fn step(mut x: u32) -> u32 {
        let mut sum = 0;
        while x > 0 {
            sum += (x % 10).pow(2);
            x /= 10;
        }
        sum
    }
    let (mut slow, mut fast) = (step(n), step(step(n)));
    while slow != fast {
        slow = step(slow);
        fast = step(step(fast));
    }
    slow == 1 // 1 kendine döner, o da bir cycle'dır
}

// 1..n arası değerli n + 1 eleman: tekrar eden değer, i -> a[i] yolunun cycle girişi.
fn find_duplicate(a: &[usize]) -> usize {
    let (mut slow, mut fast) = (a[0], a[a[0]]);
    while slow != fast {
        slow = a[slow];
        fast = a[a[fast]];
    }
    slow = 0;
    while slow != fast {
        slow = a[slow];
        fast = a[fast];
    }
    slow
}

// --- deneme ---
fn line(n: usize) -> Vec<Option<usize>> {
    (0..n).map(|i| (i + 1 < n).then_some(i + 1)).collect()
}

fn main() {
    let mut ring = line(5);
    ring[4] = Some(2); // beşinci, üçüncüye dönüyor
    assert_eq!(cycle_start(&ring, 0), Some(2));
    assert_eq!(cycle_start(&line(5), 0), None);
    assert_eq!(cycle_start(&line(1), 0), None);
    assert_eq!(cycle_start(&[Some(0)], 0), Some(0)); // kendine dönen

    assert_eq!(middle(&line(5), 0), 2); // üçüncü
    assert_eq!(middle(&line(4), 0), 2);
    assert_eq!(middle(&line(1), 0), 0);

    assert!(is_happy(19) && !is_happy(2));
    assert_eq!(find_duplicate(&[1, 3, 4, 2, 2]), 2);
    assert_eq!(find_duplicate(&[3, 1, 3, 4, 2]), 3);
    println!("tamam");
}
