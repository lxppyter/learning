const INF: i32 = i32::MAX / 2;

// cost[kişi][iş]. Herkese bir iş: en düşük toplam. O(2ⁿ · n)
fn assign(cost: &[Vec<i32>]) -> i32 {
    let n = cost.len();
    let mut f = vec![INF; 1 << n]; // f[mask]: bu işler dağıtıldı
    f[0] = 0;
    for mask in 0..1usize << n {
        let person = mask.count_ones() as usize;
        for job in 0..n {
            if mask >> job & 1 == 1 {
                continue; // iş alınmış
            }
            let next = mask | 1 << job;
            f[next] = f[next].min(f[mask] + cost[person][job]);
        }
    }
    f[(1 << n) - 1]
}

// 0'dan çıkıp her yere bir kez uğrayan ve dönen en kısa tur. O(2ⁿ · n²)
fn shortest_tour(dist: &[Vec<i32>]) -> i32 {
    let n = dist.len();
    let full = (1 << n) - 1;
    let mut f = vec![vec![INF; n]; 1 << n]; // f[mask][last]: mask gezildi, şu an last'tayız
    f[1][0] = 0;
    for mask in 1..=full {
        for last in 0..n {
            if f[mask][last] == INF {
                continue; // ulaşılamayan durum
            }
            for next in 0..n {
                if mask >> next & 1 == 1 {
                    continue;
                }
                let to = mask | 1 << next;
                f[to][next] = f[to][next].min(f[mask][last] + dist[last][next]);
            }
        }
    }
    (0..n).map(|last| f[full][last] + dist[last][0]).min().unwrap()
}

// --- deneme ---
fn main() {
    assert_eq!(assign(&[vec![4, 1, 3], vec![2, 0, 5], vec![3, 2, 2]]), 5);
    assert_eq!(assign(&[vec![7]]), 7);

    let map = [vec![0, 3, 8, 4], vec![3, 0, 5, 7], vec![8, 5, 0, 6], vec![4, 7, 6, 0]];
    assert_eq!(shortest_tour(&map), 18); // 0 → 1 → 2 → 3 → 0
    assert_eq!(shortest_tour(&[vec![0, 1, 9], vec![9, 0, 1], vec![1, 9, 0]]), 3); // tek yönlü ucuz yollar
    assert_eq!(shortest_tour(&[vec![0]]), 0);

    // 15 kişi: herkesin en iyi işi farklı, cevap 0 olmalı.
    let many: Vec<Vec<i32>> = (0..15).map(|i: i32| (0..15).map(|j| (i - j * 4 % 15).abs()).collect()).collect();
    assert_eq!(assign(&many), 0);
    println!("tamam");
}
