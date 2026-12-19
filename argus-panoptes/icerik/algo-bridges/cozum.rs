#[derive(Default)]
struct Search {
    graph: Vec<Vec<(usize, usize)>>, // (komşu, edge numarası)
    seen: Vec<Option<usize>>,        // kaçıncı sırada varıldı
    low: Vec<usize>,                 // ulaşılabilen en erken sıra
    time: usize,
    bridges: Vec<usize>,
    cut_nodes: Vec<usize>,
}

impl Search {
    fn visit(&mut self, node: usize, came_by: Option<usize>) {
        let now = self.time;
        self.time += 1;
        self.seen[node] = Some(now);
        self.low[node] = now;
        let (mut children, mut cut) = (0, false);
        for i in 0..self.graph[node].len() {
            let (next, edge) = self.graph[node][i];
            if Some(edge) == came_by {
                continue; // geldiğin edge yedek yol değildir
            }
            if let Some(earlier) = self.seen[next] {
                self.low[node] = self.low[node].min(earlier); // cycle
                continue;
            }
            self.visit(next, Some(edge));
            children += 1;
            self.low[node] = self.low[node].min(self.low[next]);
            if self.low[next] > now {
                self.bridges.push(edge);
            }
            cut |= came_by.is_some() && self.low[next] >= now;
        }
        if cut || came_by.is_none() && children > 1 {
            self.cut_nodes.push(node); // root için child sayısına bakılır
        }
    }
}

// Kopunca ağı bölen edge'lerin index'leri ve node'lar. O(V + E)
fn weak_points(n: usize, edges: &[(usize, usize)]) -> (Vec<usize>, Vec<usize>) {
    let mut graph = vec![vec![]; n];
    for (edge, &(a, b)) in edges.iter().enumerate() {
        graph[a].push((b, edge));
        graph[b].push((a, edge));
    }
    let mut s = Search { graph, seen: vec![None; n], low: vec![0; n], ..Default::default() };
    for node in 0..n {
        if s.seen[node].is_none() {
            s.visit(node, None);
        }
    }
    s.bridges.sort();
    s.cut_nodes.sort();
    (s.bridges, s.cut_nodes)
}

// --- deneme ---
fn main() {
    let mut office = vec![(0, 1), (1, 2), (2, 0), (1, 3), (3, 4), (4, 5), (5, 3)];
    assert_eq!(weak_points(6, &office), (vec![3], vec![1, 3]));
    office.push((2, 4)); // yedek
    assert_eq!(weak_points(6, &office), (vec![], vec![]));

    assert_eq!(weak_points(3, &[(0, 1), (1, 2)]), (vec![0, 1], vec![1])); // zincir
    assert_eq!(weak_points(3, &[(1, 0), (0, 2)]), (vec![0, 1], vec![0])); // root
    assert_eq!(weak_points(2, &[(0, 1), (0, 1)]), (vec![], vec![])); // çift kablo
    assert_eq!(weak_points(4, &[(0, 1), (2, 3)]), (vec![0, 1], vec![])); // iki parça
    println!("tamam");
}
