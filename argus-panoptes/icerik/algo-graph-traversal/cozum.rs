// Node'lar 0..n; g[i], i'nin neighbor'ları.
type Graph = Vec<Vec<usize>>;

// Ziyaret sırası. O(V + E)
fn bfs(g: &Graph, start: usize) -> Vec<usize> {
    let mut seen = vec![false; g.len()];
    seen[start] = true;
    let mut queue = vec![start];
    let mut head = 0;
    while head < queue.len() {
        for &next in &g[queue[head]] {
            if !seen[next] {
                seen[next] = true; // eklerken işaretle
                queue.push(next);
            }
        }
        head += 1;
    }
    queue
}

fn dfs(g: &Graph, start: usize) -> Vec<usize> {
    fn visit(g: &Graph, n: usize, seen: &mut [bool], order: &mut Vec<usize>) {
        seen[n] = true;
        order.push(n);
        for &next in &g[n] {
            if !seen[next] {
                visit(g, next, seen, order);
            }
        }
    }
    let mut order = Vec::new();
    visit(g, start, &mut vec![false; g.len()], &mut order);
    order
}

// Edge sayısı en az olan yol; yoksa None.
fn shortest_path(g: &Graph, from: usize, to: usize) -> Option<Vec<usize>> {
    let mut parent = vec![None; g.len()];
    parent[from] = Some(from); // başlangıç kendini gösterir
    let mut queue = std::collections::VecDeque::from([from]);
    while let Some(n) = queue.pop_front() {
        if n == to {
            let mut path = vec![to];
            while *path.last()? != from {
                path.push(parent[*path.last()?]?);
            }
            path.reverse();
            return Some(path);
        }
        for &next in &g[n] {
            if parent[next].is_none() {
                parent[next] = Some(n);
                queue.push_back(next);
            }
        }
    }
    None
}

// 1'ler kara. Yan yana (köşegen hariç) karalar bir adadır. O(satır · sütun)
fn count_islands(grid: &[Vec<u8>]) -> usize {
    let mut g = grid.to_vec(); // ziyaret edilen karayı 0 yapacağız
    let mut islands = 0;
    for r in 0..g.len() {
        for c in 0..g[r].len() {
            if g[r][c] == 0 {
                continue;
            }
            islands += 1; // yeni bir parça
            g[r][c] = 0;
            let mut stack = vec![(r, c)];
            while let Some((y, x)) = stack.pop() {
                // 0'dan bir eksik, wrapping ile dev bir sayı olur; get onu eler.
                for (ny, nx) in [(y.wrapping_sub(1), x), (y + 1, x), (y, x.wrapping_sub(1)), (y, x + 1)] {
                    if g.get(ny).and_then(|row| row.get(nx)) == Some(&1) {
                        g[ny][nx] = 0;
                        stack.push((ny, nx));
                    }
                }
            }
        }
    }
    islands
}

// --- deneme ---
fn main() {
    // A=0 B=1 C=2 D=3 E=4 F=5 X=6
    let g: Graph = vec![vec![1, 2], vec![0, 3, 4], vec![0, 4], vec![1], vec![1, 2, 5], vec![4], vec![]];
    assert_eq!(bfs(&g, 0), vec![0, 1, 2, 3, 4, 5]);
    assert_eq!(dfs(&g, 0), vec![0, 1, 3, 4, 2, 5]);
    assert_eq!(shortest_path(&g, 0, 5), Some(vec![0, 1, 4, 5]));
    assert_eq!(shortest_path(&g, 0, 0), Some(vec![0]));
    assert_eq!(shortest_path(&g, 0, 6), None); // ayrı parça

    let grid = vec![vec![1, 1, 0, 0, 0], vec![1, 0, 0, 1, 1], vec![0, 0, 0, 0, 1], vec![0, 1, 0, 0, 0]];
    assert_eq!(count_islands(&grid), 3);
    assert_eq!(count_islands(&[]), 0);
    println!("tamam");
}
