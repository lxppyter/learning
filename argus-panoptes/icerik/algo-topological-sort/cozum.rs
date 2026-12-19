// İşler 0..n; deps[a] = a'nın beklediği işler.
type Deps = Vec<Vec<usize>>;

// Paralel yapılabilecek dalgalar; döngü varsa None. O(V + E)
fn waves(deps: &Deps) -> Option<Vec<Vec<usize>>> {
    let mut waiting: Vec<usize> = deps.iter().map(Vec::len).collect(); // in-degree
    let mut blocks = vec![Vec::new(); deps.len()]; // b bitince sayısı düşecek işler
    for (job, needs) in deps.iter().enumerate() {
        for &b in needs {
            blocks[b].push(job);
        }
    }
    let mut out = Vec::new();
    let mut ready: Vec<usize> = (0..deps.len()).filter(|&j| waiting[j] == 0).collect();
    let mut done = 0;
    while !ready.is_empty() {
        done += ready.len();
        let mut next = Vec::new();
        for &job in &ready {
            for &other in &blocks[job] {
                waiting[other] -= 1;
                if waiting[other] == 0 {
                    next.push(other);
                }
            }
        }
        out.push(std::mem::replace(&mut ready, next));
    }
    (done == deps.len()).then_some(out) // eksik kaldıysa döngü var
}

#[derive(Clone, Copy, PartialEq)]
enum State {
    New,
    Working,
    Done,
}

// Aynı iş DFS ile: bekledikleri bitince listeye yaz.
fn topo_sort_dfs(deps: &Deps) -> Option<Vec<usize>> {
    fn visit(job: usize, deps: &Deps, state: &mut [State], out: &mut Vec<usize>) -> bool {
        match state[job] {
            State::Done => return true,
            State::Working => return false, // döngü
            State::New => state[job] = State::Working,
        }
        if !deps[job].iter().all(|&n| visit(n, deps, state, out)) {
            return false;
        }
        state[job] = State::Done;
        out.push(job);
        true
    }
    let (mut state, mut out) = (vec![State::New; deps.len()], Vec::new());
    (0..deps.len()).all(|j| visit(j, deps, &mut state, &mut out)).then_some(out)
}

// --- deneme ---
// Belirli bir sırayı değil, kuralı kontrol et.
fn valid(order: &[usize], deps: &Deps) -> bool {
    let at = |x: usize| order.iter().position(|&o| o == x);
    order.len() == deps.len() && deps.iter().enumerate().all(|(j, needs)| needs.iter().all(|&n| at(n) < at(j)))
}

fn main() {
    // 0 uygulama, 1 arayuz, 2 api, 3 tasarim, 4 veri
    let mut deps: Deps = vec![vec![1, 2], vec![3], vec![4], vec![], vec![]];
    let w = waves(&deps).unwrap();
    assert_eq!(w, vec![vec![3, 4], vec![1, 2], vec![0]]);
    assert!(valid(&w.concat(), &deps));
    assert!(valid(&topo_sort_dfs(&deps).unwrap(), &deps));

    deps[4] = vec![0]; // senaryodaki düğüm: veri, uygulama'yı bekliyor
    assert_eq!(waves(&deps), None);
    assert_eq!(topo_sort_dfs(&deps), None);
    assert_eq!(waves(&vec![]), Some(vec![]));
    println!("tamam");
}
