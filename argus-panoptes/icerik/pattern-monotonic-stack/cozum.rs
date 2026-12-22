// Her gün için: daha sıcak bir güne kaç gün var? Yoksa 0. O(n)
fn days_until_warmer(temps: &[i32]) -> Vec<usize> {
    let mut wait = vec![0; temps.len()];
    let mut stack: Vec<usize> = Vec::new(); // cevabını bekleyen günlerin index'leri
    for (i, &temp) in temps.iter().enumerate() {
        while let Some(j) = stack.pop_if(|&mut top| temps[top] < temp) {
            wait[j] = i - j;
        }
        stack.push(i);
    }
    wait
}

// Histograma sığan en büyük dikdörtgenin alanı. O(n)
fn largest_rectangle(heights: &[usize]) -> usize {
    let mut stack: Vec<usize> = Vec::new(); // boyları küçükten büyüğe giden sütunlar
    let mut best = 0;
    for i in 0..=heights.len() {
        let current = heights.get(i).copied().unwrap_or(0); // sondaki 0, stack'i boşaltır
        while let Some(column) = stack.pop_if(|&mut top| heights[top] >= current) {
            let left = stack.last().map_or(0, |&top| top + 1);
            best = best.max(heights[column] * (i - left));
        }
        stack.push(i);
    }
    best
}

// --- deneme ---
fn main() {
    assert_eq!(days_until_warmer(&[21, 19, 20, 24, 22, 25]), vec![3, 1, 1, 2, 1, 0]);
    assert_eq!(days_until_warmer(&[20, 20]), vec![0, 0]); // eşit, daha sıcak değildir
    assert_eq!(largest_rectangle(&[3, 1, 4, 5, 2]), 8);
    assert_eq!(largest_rectangle(&[2, 2, 2]), 6);
    assert_eq!(largest_rectangle(&[]), 0);

    // Basit çözümle aynı sonuç: her başlangıçtan sağa uzat.
    let wave: Vec<usize> = (0..300).map(|i| i * 7919 % 101).collect();
    let mut slow = 0;
    for i in 0..wave.len() {
        let mut low = wave[i];
        for j in i..wave.len() {
            low = low.min(wave[j]);
            slow = slow.max(low * (j - i + 1));
        }
    }
    assert_eq!(largest_rectangle(&wave), slow);
    println!("tamam");
}
