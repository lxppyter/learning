// Bütün farklı subset'ler. O(n · 2ⁿ)
fn subsets(nums: &[i32]) -> Vec<Vec<i32>> {
    fn go(a: &[i32], path: &mut Vec<i32>, out: &mut Vec<Vec<i32>>) {
        out.push(path.clone()); // kopya: path değişmeye devam edecek
        for i in 0..a.len() {
            if i > 0 && a[i] == a[i - 1] {
                continue; // aynı seviyede aynı değer
            }
            path.push(a[i]); // seç
            go(&a[i + 1..], path, out); // ilerle: yalnızca sağdakiler
            path.pop(); // geri al
        }
    }
    let mut a = nums.to_vec();
    a.sort(); // eşitler yan yana gelsin
    let mut out = Vec::new();
    go(&a, &mut Vec::new(), &mut out);
    out
}

// Bütün sıralamalar. O(n · n!)
fn permutations(nums: &[i32]) -> Vec<Vec<i32>> {
    fn go(nums: &[i32], used: &mut [bool], path: &mut Vec<i32>, out: &mut Vec<Vec<i32>>) {
        if path.len() == nums.len() {
            out.push(path.clone());
            return;
        }
        for i in 0..nums.len() {
            if used[i] {
                continue;
            }
            used[i] = true;
            path.push(nums[i]);
            go(nums, used, path, out);
            path.pop();
            used[i] = false;
        }
    }
    let mut out = Vec::new();
    go(nums, &mut vec![false; nums.len()], &mut Vec::new(), &mut out);
    out
}

// Toplamı target olan combination'lar; her sayı istenildiği kadar kullanılabilir.
fn combination_sum(nums: &[u32], target: u32) -> Vec<Vec<u32>> {
    fn go(a: &[u32], left: u32, path: &mut Vec<u32>, out: &mut Vec<Vec<u32>>) {
        if left == 0 {
            out.push(path.clone());
        }
        for i in 0..a.len() {
            if a[i] > left {
                break; // sağındakiler de büyük: buda
            }
            path.push(a[i]);
            go(&a[i..], left - a[i], path, out); // i dahil: aynı sayı tekrar seçilebilir
            path.pop();
        }
    }
    let mut a = nums.to_vec();
    a.sort();
    let mut out = Vec::new();
    go(&a, target, &mut Vec::new(), &mut out);
    out
}

// n vezir: çözümler satır satır sütun numaraları, placed yerleştirilen vezir sayısı.
struct Queens {
    n: usize,
    path: Vec<usize>,
    cols: Vec<bool>,
    down: Vec<bool>, // satır - sütun + n
    up: Vec<bool>,   // satır + sütun
    solutions: Vec<Vec<usize>>,
    placed: usize,
}

impl Queens {
    fn solve(n: usize) -> Self {
        let mut q = Queens {
            n,
            path: vec![],
            cols: vec![false; n],
            down: vec![false; 2 * n],
            up: vec![false; 2 * n],
            solutions: vec![],
            placed: 0,
        };
        q.go(0);
        q
    }

    fn mark(&mut self, r: usize, c: usize, on: bool) {
        self.cols[c] = on;
        self.down[r + self.n - c] = on;
        self.up[r + c] = on;
    }

    fn go(&mut self, r: usize) {
        if r == self.n {
            self.solutions.push(self.path.clone());
            return;
        }
        for c in 0..self.n {
            if self.cols[c] || self.down[r + self.n - c] || self.up[r + c] {
                continue; // buda
            }
            self.placed += 1;
            self.path.push(c);
            self.mark(r, c, true);
            self.go(r + 1);
            self.mark(r, c, false);
            self.path.pop();
        }
    }
}

// --- deneme ---
fn main() {
    let want = vec![vec![], vec![1], vec![1, 2], vec![1, 2, 3], vec![1, 3], vec![2], vec![2, 3], vec![3]];
    assert_eq!(subsets(&[1, 2, 3]), want);
    assert_eq!(subsets(&[1, 2, 2]).len(), 6); // tekrarsız
    assert_eq!(permutations(&[1, 2, 3])[..2], [vec![1, 2, 3], vec![1, 3, 2]]);
    assert_eq!(permutations(&[1, 2, 3, 4, 5]).len(), 120);
    assert_eq!(combination_sum(&[7, 2, 3, 6], 7), vec![vec![2, 2, 3], vec![7]]);
    assert!(combination_sum(&[2], 3).is_empty());

    assert_eq!(Queens::solve(4).solutions, vec![vec![1, 3, 0, 2], vec![2, 0, 3, 1]]);
    assert!(Queens::solve(3).solutions.is_empty());
    let eight = Queens::solve(8);
    assert_eq!(eight.solutions.len(), 92);
    assert_eq!(eight.placed, 2056); // pruning sayesinde 16,8 milyon yerine
    println!("tamam");
}
