type Edge = (usize, usize, f64); // (nereden, nereye, maliyet)

const INF: f64 = f64::INFINITY;

// Her node'a uzaklık (ulaşılamıyorsa INF); negative cycle varsa None. O(V · E)
fn bellman_ford(n: usize, edges: &[Edge], start: usize) -> Option<Vec<f64>> {
    let mut dist = vec![INF; n];
    dist[start] = 0.0;
    for _ in 0..n {
        let mut changed = false;
        for &(a, b, cost) in edges {
            if dist[a] + cost < dist[b] {
                dist[b] = dist[a] + cost; // INF + cost yine INF: ulaşılamayan node zararsız
                changed = true;
            }
        }
        if !changed {
            return Some(dist); // iyileşme bitti
        }
    }
    None // n'inci turda hâlâ iyileşiyor: negative cycle
}

// En fazla k aktarmayla en ucuz uçuş.
fn cheapest_flight(n: usize, edges: &[Edge], from: usize, to: usize, k: usize) -> Option<f64> {
    let mut dist = vec![INF; n];
    dist[from] = 0.0;
    for _ in 0..=k {
        let mut next = dist.clone(); // önceki turun kopyası: tur başına en fazla bir edge
        for &(a, b, cost) in edges {
            next[b] = next[b].min(dist[a] + cost);
        }
        dist = next;
    }
    (dist[to] < INF).then_some(dist[to])
}

// rates[a][b] = 1 birim a kaç b eder. Çarpımı 1'i geçen bir cycle var mı?
fn has_arbitrage(rates: &[Vec<f64>]) -> bool {
    const EPS: f64 = 1e-9; // kayan nokta gürültüsünü kâr sanma
    let n = rates.len();
    let mut edges = Vec::new();
    for a in 0..n {
        edges.push((n, a, 0.0)); // hepsine ulaşan yapay başlangıç
        for b in (0..n).filter(|&b| b != a) {
            edges.push((a, b, -rates[a][b].ln() + EPS));
        }
    }
    bellman_ford(n + 1, &edges, n).is_none()
}

// --- deneme ---
fn main() {
    // A=0 B=1 C=2 D=3 E=4 (E'ye yol yok)
    let mut edges = vec![(2, 3, 2.0), (1, 2, -3.0), (0, 2, 2.0), (0, 1, 4.0)];
    assert_eq!(bellman_ford(5, &edges, 0), Some(vec![0.0, 4.0, 1.0, 3.0, INF]));
    edges.push((3, 1, -1.0));
    assert_eq!(bellman_ford(5, &edges, 0), None); // negative cycle

    let flights = [(0, 1, 100.0), (1, 2, 100.0), (0, 2, 500.0)];
    assert_eq!(cheapest_flight(3, &flights, 0, 2, 0), Some(500.0)); // aktarmasız
    assert_eq!(cheapest_flight(3, &flights, 0, 2, 1), Some(200.0));
    assert_eq!(cheapest_flight(3, &flights, 2, 0, 5), None);

    assert!(!has_arbitrage(&[vec![1.0, 0.5], vec![2.0, 1.0]])); // 0,5 · 2 = 1: kâr yok
    let rates = [vec![1.0, 0.5, 0.2], vec![1.9, 1.0, 0.45], vec![4.9, 2.2, 1.0]];
    assert!(has_arbitrage(&rates)); // 0,5 · 0,45 · 4,9 > 1
    println!("tamam");
}
