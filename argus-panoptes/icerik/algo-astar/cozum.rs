use std::cmp::Reverse;
use std::collections::{BinaryHeap, HashMap, HashSet};

type Cell = (usize, usize);

fn manhattan(a: Cell, b: Cell) -> usize {
    a.0.abs_diff(b.0) + a.1.abs_diff(b.1)
}

// '#' duvar. Dört yönlü ızgarada en kısa yol ve işlenen hücre sayısı; yol yoksa None.
fn a_star(grid: &[&str], start: Cell, goal: Cell, h: fn(Cell, Cell) -> usize) -> (Option<Vec<Cell>>, usize) {
    let mut g = HashMap::from([(start, 0)]);
    let mut prev: HashMap<Cell, Cell> = HashMap::new();
    let mut done = HashSet::new();
    // Sıralama: en küçük f; eşitse hedefe yakın olan (küçük h).
    let mut heap = BinaryHeap::from([Reverse((h(start, goal), h(start, goal), start))]);
    while let Some(Reverse((_, _, cur))) = heap.pop() {
        if !done.insert(cur) {
            continue; // bayat kayıt
        }
        if cur == goal {
            // Hedef heap'ten çıktığında dur.
            let mut path = vec![cur];
            while let Some(&p) = prev.get(path.last().unwrap()) {
                path.push(p);
            }
            path.reverse();
            return (Some(path), done.len());
        }
        let (r, c) = cur;
        for next in [(r.wrapping_sub(1), c), (r + 1, c), (r, c.wrapping_sub(1)), (r, c + 1)] {
            let cell = grid.get(next.0).and_then(|row| row.as_bytes().get(next.1));
            if cell.is_none_or(|&b| b == b'#') {
                continue; // ızgaranın dışı ya da duvar
            }
            let cost = g[&cur] + 1;
            if g.get(&next).is_none_or(|&old| cost < old) {
                g.insert(next, cost);
                prev.insert(next, cur);
                heap.push(Reverse((cost + h(next, goal), h(next, goal), next)));
            }
        }
    }
    (None, done.len())
}

// --- deneme ---
fn main() {
    let (path, visited) = a_star(&["S..", "##.", "..H"], (0, 0), (2, 2), manhattan);
    assert_eq!(path, Some(vec![(0, 0), (0, 1), (0, 2), (1, 2), (2, 2)]));
    assert_eq!(visited, 5); // dersteki tablo

    assert_eq!(a_star(&["S#H"], (0, 0), (0, 2), manhattan).0, None);
    assert_eq!(a_star(&["S"], (0, 0), (0, 0), manhattan).0, Some(vec![(0, 0)]));

    // Açık alanda: h = 0 (Dijkstra) ile aynı uzunluk, çok daha az hücre.
    let row = ".".repeat(21);
    let field = vec![row.as_str(); 21];
    let (fast, fast_visited) = a_star(&field, (10, 10), (10, 20), manhattan);
    let (slow, slow_visited) = a_star(&field, (10, 10), (10, 20), |_, _| 0);
    assert_eq!(fast.unwrap().len(), 11);
    assert_eq!(slow.unwrap().len(), 11);
    assert_eq!(fast_visited, 11);
    assert!(slow_visited > 100);
    println!("tamam");
}
