// children[i]: i'nin child'ları; root 0.

// Kimse parent'ıyla birlikte seçilmeden en büyük toplam. O(n)
fn best_party(value: &[i32], children: &[Vec<usize>]) -> i32 {
    let (take, skip) = solve(0, value, children);
    take.max(skip)
}

// Alt tree için (node seçilirse, seçilmezse) en iyi toplamlar
fn solve(node: usize, value: &[i32], children: &[Vec<usize>]) -> (i32, i32) {
    let (mut take, mut skip) = (value[node], 0);
    for &child in &children[node] {
        let (child_take, child_skip) = solve(child, value, children);
        take += child_skip;
        skip += child_take.max(child_skip);
    }
    (take, skip)
}

// En uzak iki node arasındaki edge sayısı. O(n)
fn diameter(children: &[Vec<usize>]) -> usize {
    let mut best = 0;
    depth(0, children, &mut best);
    best
}

fn depth(node: usize, children: &[Vec<usize>], best: &mut usize) -> usize {
    let mut longest = 0; // şimdiye kadarki en derin kol
    for &child in &children[node] {
        let arm = depth(child, children, best) + 1;
        *best = (*best).max(longest + arm); // iki kolu burada birleştir
        longest = longest.max(arm);
    }
    longest // yukarıya yalnızca tek kol
}

// --- deneme ---
fn main() {
    let company = vec![vec![1, 2], vec![3, 4], vec![5], vec![], vec![], vec![]];
    assert_eq!(best_party(&[4, 4, 7, 2, 5, 1], &company), 14); // 2, 3 ve 4
    assert_eq!(best_party(&[9], &[vec![]]), 9);
    let chain = vec![vec![1], vec![2], vec![3], vec![4], vec![]];
    assert_eq!(best_party(&[2, 7, 9, 3, 1], &chain), 12); // zincir: 2 + 9 + 1

    assert_eq!(diameter(&company), 4); // 3 → 1 → 0 → 2 → 5
    assert_eq!(diameter(&[vec![]]), 0);
    // En uzun yol root'tan geçmiyor: 4 → 2 → 1 → 3 → 5
    assert_eq!(diameter(&[vec![1], vec![2, 3], vec![4], vec![5], vec![], vec![]]), 4);
    println!("tamam");
}
