// En ucuz yolun maliyeti ve adımları ("sağ" / "aşağı"). O(satır · sütun)
fn cheapest_path(grid: &[Vec<u32>]) -> (u32, Vec<&'static str>) {
    let (rows, cols) = (grid.len(), grid[0].len());
    let mut f = vec![vec![0; cols]; rows]; // f[r][c]: (r, c)'ye varmanın en düşük maliyeti
    for r in 0..rows {
        for c in 0..cols {
            let best = match (r, c) {
                (0, 0) => 0,
                (0, _) => f[0][c - 1],
                (_, 0) => f[r - 1][0],
                _ => f[r - 1][c].min(f[r][c - 1]),
            };
            f[r][c] = grid[r][c] + best;
        }
    }

    // Köşeden geriye: her adımda ucuz olan komşuya dön.
    let (mut r, mut c) = (rows - 1, cols - 1);
    let mut path = Vec::new();
    while r + c > 0 {
        if c == 0 || (r > 0 && f[r - 1][c] <= f[r][c - 1]) {
            path.push("aşağı");
            r -= 1;
        } else {
            path.push("sağ");
            c -= 1;
        }
    }
    path.reverse();
    (f[rows - 1][cols - 1], path)
}

// Engellere (true) basmadan kaç yol var? Tek satır bellek: O(sütun)
fn count_paths(blocked: &[Vec<bool>]) -> u64 {
    let mut row = vec![0; blocked[0].len()];
    row[0] = 1;
    for line in blocked {
        for (c, &wall) in line.iter().enumerate() {
            if wall {
                row[c] = 0;
            } else if c > 0 {
                row[c] += row[c - 1]; // üstteki (eski değer) + soldaki
            }
        }
    }
    row[row.len() - 1]
}

// --- deneme ---
fn main() {
    let depot = [vec![1, 3, 1], vec![1, 5, 1], vec![4, 2, 1]];
    assert_eq!(cheapest_path(&depot), (7, vec!["sağ", "sağ", "aşağı", "aşağı"]));
    assert_eq!(cheapest_path(&[vec![5]]), (5, vec![]));
    assert_eq!(cheapest_path(&[vec![1, 2, 3]]), (6, vec!["sağ", "sağ"]));

    let paths = |lines: &[&str]| {
        let blocked: Vec<Vec<bool>> = lines.iter().map(|l| l.chars().map(|ch| ch == '#').collect()).collect();
        count_paths(&blocked)
    };
    assert_eq!(paths(&["...", "...", "..."]), 6);
    assert_eq!(paths(&["...", ".#.", "..."]), 2); // ortası kapalı
    assert_eq!(paths(&["...", "..."]), 3);
    assert_eq!(paths(&[".#."]), 0); // engelden sonrası ulaşılamaz
    assert_eq!(paths(&["#"]), 0); // başlangıç kapalı
    println!("tamam");
}
