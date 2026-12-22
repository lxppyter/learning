use std::collections::HashSet;

// graph[a]: a'dan çıkan oklar
type Graph = Vec<Vec<usize>>;

fn visit(graph: &Graph, node: usize, seen: &mut [bool], finished: &mut Vec<usize>) {
    seen[node] = true;
    for &next in &graph[node] {
        if !seen[next] {
            visit(graph, next, seen, finished);
        }
    }
    finished.push(node); // işi bitti
}

fn collect(reversed: &Graph, node: usize, id: usize, group: &mut [Option<usize>]) {
    group[node] = Some(id);
    for &next in &reversed[node] {
        if group[next].is_none() {
            collect(reversed, next, id, group);
        }
    }
}

// Her node'un grup numarası. Oklar küçük numaralı gruptan büyüğe gider. O(V + E)
fn components(graph: &Graph) -> Vec<usize> {
    let n = graph.len();
    let (mut finished, mut seen) = (vec![], vec![false; n]);
    for node in 0..n {
        if !seen[node] {
            visit(graph, node, &mut seen, &mut finished);
        }
    }

    let mut reversed = vec![vec![]; n];
    for (node, nexts) in graph.iter().enumerate() {
        for &next in nexts {
            reversed[next].push(node);
        }
    }

    let mut group = vec![None; n];
    let mut count = 0;
    for &node in finished.iter().rev() {
        if group[node].is_none() {
            collect(&reversed, node, count, &mut group);
            count += 1;
        }
    }
    group.into_iter().flatten().collect()
}

// Herkese ulaşmak için başlanması gereken en az sayıda node. O(V + E)
fn starters(graph: &Graph) -> Vec<usize> {
    let group = components(graph);
    let mut covered = HashSet::new(); // başka gruptan ok alanlar
    for (node, nexts) in graph.iter().enumerate() {
        for &next in nexts {
            if group[next] != group[node] {
                covered.insert(group[next]);
            }
        }
    }
    // insert yalnızca ilk seferde true döner: gruptan tek kişi yeter
    (0..graph.len()).filter(|&node| covered.insert(group[node])).collect()
}

// --- deneme ---
fn main() {
    let branches = vec![vec![1], vec![2], vec![0, 3], vec![4], vec![3], vec![4, 6], vec![5]];
    assert_eq!(components(&branches), [1, 1, 1, 2, 2, 0, 0]);
    assert_eq!(starters(&branches), [0, 5]);

    let chain = vec![vec![1], vec![2], vec![]]; // cycle yok
    assert_eq!(components(&chain), [0, 1, 2]);
    assert_eq!(starters(&chain), [0]);
    assert_eq!(components(&vec![vec![1], vec![2], vec![0]]), [0, 0, 0]); // tek halka
    assert_eq!(starters(&vec![vec![]; 3]), [0, 1, 2]); // kimse kimseye iletmiyor
    assert!(components(&vec![]).is_empty());

    // 4 → 5 eklenince iki grup birleşir
    let merged = vec![vec![1], vec![2], vec![0, 3], vec![4], vec![3, 5], vec![4, 6], vec![5]];
    assert_eq!(starters(&merged), [0]);
    println!("tamam");
}
