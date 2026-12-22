LINES = [
    (0, 1, 2), (3, 4, 5), (6, 7, 8),  # satırlar
    (0, 3, 6), (1, 4, 7), (2, 5, 8),  # sütunlar
    (0, 4, 8), (2, 4, 6),
]
OTHER = {"X": "O", "O": "X"}


def won(board, player):
    return any(all(board[i] == player for i in line) for line in LINES)


def score(board, me, alpha=-1, beta=1):
    """Sırası gelen oyuncu için sonuç: 1 kazanç, 0 beraberlik, -1 kayıp"""
    if won(board, OTHER[me]):  # rakip az önce kazandı
        return -1
    if "." not in board:
        return 0
    best = -1
    for i in range(9):
        if board[i] != ".":
            continue
        board[i] = me
        best = max(best, -score(board, OTHER[me], -beta, -alpha))
        board[i] = "."  # geri al
        alpha = max(alpha, best)
        if alpha >= beta:  # rakip buraya izin vermez
            break
    return best


def best_move(board, me):
    """En iyi hamlenin karesi; tahta doluysa -1"""
    move, best = -1, -2
    for i in range(9):
        if board[i] != ".":
            continue
        board[i] = me
        value = -score(board, OTHER[me])
        board[i] = "."
        if value > best:
            move, best = i, value
    return move


def first_wins(n, moves):
    """n taş var, her hamlede moves'tan biri kadar alınıyor, son taşı alan kazanıyor.
    Sıradaki oyuncu kazanır mı? O(n · hamle sayısı)"""
    wins = [False]  # taş kalmadı: önceki oyuncu kazandı
    for left in range(1, n + 1):
        wins.append(any(m <= left and not wins[left - m] for m in moves))
    return wins[n]


if __name__ == "__main__":
    assert score(list("........."), "X") == 0  # iki taraf da hatasızsa berabere
    assert best_move(list("XOXOO..X."), "X") == 5
    assert score(list("XOXOO..X."), "X") == 0
    assert best_move(list("XX.OO...."), "X") == 2  # hemen kazan
    assert best_move(list("OO.X...X."), "X") == 2  # rakibi durdur
    assert best_move(list("XOXXOOOXX"), "O") == -1

    assert not first_wins(4, [1, 2, 3])
    assert first_wins(21, [1, 2, 3])
    assert not first_wins(0, [1])
    assert not first_wins(7, [1, 4, 9])  # kare sayıda taş
    print("tamam")
