package main

import (
	"bytes"
	"fmt"
)

var lines = [8][3]int{
	{0, 1, 2}, {3, 4, 5}, {6, 7, 8}, // satırlar
	{0, 3, 6}, {1, 4, 7}, {2, 5, 8}, // sütunlar
	{0, 4, 8}, {2, 4, 6},
}

func other(player byte) byte {
	if player == 'X' {
		return 'O'
	}
	return 'X'
}

func won(board []byte, p byte) bool {
	for _, l := range lines {
		if board[l[0]] == p && board[l[1]] == p && board[l[2]] == p {
			return true
		}
	}
	return false
}

// Sırası gelen oyuncu için sonuç: 1 kazanç, 0 beraberlik, -1 kayıp.
// board 9 kare, boş olan '.'; ilk çağrıda alpha -1, beta 1.
func Score(board []byte, me byte, alpha, beta int) int {
	if won(board, other(me)) {
		return -1 // rakip az önce kazandı
	}
	if !bytes.Contains(board, []byte(".")) {
		return 0
	}
	best := -1
	for i := range board {
		if board[i] != '.' {
			continue
		}
		board[i] = me
		best = max(best, -Score(board, other(me), -beta, -alpha))
		board[i] = '.' // geri al
		alpha = max(alpha, best)
		if alpha >= beta {
			break // rakip buraya izin vermez
		}
	}
	return best
}

// En iyi hamlenin karesi; tahta doluysa -1
func BestMove(board []byte, me byte) int {
	move, best := -1, -2
	for i := range board {
		if board[i] != '.' {
			continue
		}
		board[i] = me
		value := -Score(board, other(me), -1, 1)
		board[i] = '.'
		if value > best {
			move, best = i, value
		}
	}
	return move
}

// n taş var, her hamlede moves'tan biri kadar alınıyor, son taşı alan kazanıyor.
// Sıradaki oyuncu kazanır mı? O(n · hamle sayısı)
func FirstWins(n int, moves []int) bool {
	wins := make([]bool, n+1) // 0 taş: önceki oyuncu kazandı
	for left := 1; left <= n; left++ {
		for _, m := range moves {
			if m <= left && !wins[left-m] {
				wins[left] = true
			}
		}
	}
	return wins[n]
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	check(Score([]byte("........."), 'X', -1, 1) == 0, "iki taraf da hatasızsa berabere")
	check(BestMove([]byte("XOXOO..X."), 'X') == 5, "5")
	check(Score([]byte("XOXOO..X."), 'X', -1, 1) == 0, "5 berabere getirir")
	check(BestMove([]byte("XX.OO...."), 'X') == 2, "hemen kazan")
	check(BestMove([]byte("OO.X...X."), 'X') == 2, "rakibi durdur")
	check(BestMove([]byte("XOXXOOOXX"), 'O') == -1, "tahta dolu")

	check(!FirstWins(4, []int{1, 2, 3}), "4 taş")
	check(FirstWins(21, []int{1, 2, 3}), "21 taş")
	check(!FirstWins(0, []int{1}), "taş yok")
	check(!FirstWins(7, []int{1, 4, 9}), "kare sayıda taş")
	fmt.Println("tamam")
}
