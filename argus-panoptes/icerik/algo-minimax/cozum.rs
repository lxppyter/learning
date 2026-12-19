type Board = [u8; 9]; // boş kare b'.'

const LINES: [[usize; 3]; 8] = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // satırlar
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // sütunlar
    [0, 4, 8], [2, 4, 6],
];

fn other(player: u8) -> u8 {
    if player == b'X' { b'O' } else { b'X' }
}

fn won(board: &Board, player: u8) -> bool {
    LINES.iter().any(|line| line.iter().all(|&i| board[i] == player))
}

// Sırası gelen oyuncu için sonuç: 1 kazanç, 0 beraberlik, -1 kayıp.
// İlk çağrıda alpha -1, beta 1.
fn score(board: &mut Board, me: u8, mut alpha: i32, beta: i32) -> i32 {
    if won(board, other(me)) {
        return -1; // rakip az önce kazandı
    }
    if !board.contains(&b'.') {
        return 0;
    }
    let mut best = -1;
    for i in 0..9 {
        if board[i] != b'.' {
            continue;
        }
        board[i] = me;
        best = best.max(-score(board, other(me), -beta, -alpha));
        board[i] = b'.'; // geri al
        alpha = alpha.max(best);
        if alpha >= beta {
            break; // rakip buraya izin vermez
        }
    }
    best
}

// En iyi hamlenin karesi; tahta doluysa None
fn best_move(board: &mut Board, me: u8) -> Option<usize> {
    let mut best: Option<(i32, usize)> = None;
    for i in 0..9 {
        if board[i] != b'.' {
            continue;
        }
        board[i] = me;
        let value = -score(board, other(me), -1, 1);
        board[i] = b'.';
        if best.is_none_or(|(b, _)| value > b) {
            best = Some((value, i));
        }
    }
    best.map(|(_, i)| i)
}

// n taş var, her hamlede moves'tan biri kadar alınıyor, son taşı alan kazanıyor.
// Sıradaki oyuncu kazanır mı? O(n · hamle sayısı)
fn first_wins(n: usize, moves: &[usize]) -> bool {
    let mut wins = vec![false]; // taş kalmadı: önceki oyuncu kazandı
    for left in 1..=n {
        wins.push(moves.iter().any(|&m| m <= left && !wins[left - m]));
    }
    wins[n]
}

// --- deneme ---
fn board(squares: &Board) -> Board {
    *squares
}

fn main() {
    assert_eq!(score(&mut board(b"........."), b'X', -1, 1), 0); // iki taraf da hatasızsa berabere
    assert_eq!(best_move(&mut board(b"XOXOO..X."), b'X'), Some(5));
    assert_eq!(score(&mut board(b"XOXOO..X."), b'X', -1, 1), 0);
    assert_eq!(best_move(&mut board(b"XX.OO...."), b'X'), Some(2)); // hemen kazan
    assert_eq!(best_move(&mut board(b"OO.X...X."), b'X'), Some(2)); // rakibi durdur
    assert_eq!(best_move(&mut board(b"XOXXOOOXX"), b'O'), None);

    assert!(!first_wins(4, &[1, 2, 3]));
    assert!(first_wins(21, &[1, 2, 3]));
    assert!(!first_wins(0, &[1]));
    assert!(!first_wins(7, &[1, 4, 9])); // kare sayıda taş
    println!("tamam");
}
