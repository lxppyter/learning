final int[][] LINES = {
  {0, 1, 2}, {3, 4, 5}, {6, 7, 8}, // satırlar
  {0, 3, 6}, {1, 4, 7}, {2, 5, 8}, // sütunlar
  {0, 4, 8}, {2, 4, 6},
};

char other(char player) {
  return player == 'X' ? 'O' : 'X';
}

boolean won(char[] board, char player) {
  return Arrays.stream(LINES).anyMatch(l -> Arrays.stream(l).allMatch(i -> board[i] == player));
}

// Sırası gelen oyuncu için sonuç: 1 kazanç, 0 beraberlik, -1 kayıp.
// Tahta 9 kare, boş olan '.'; ilk çağrıda alpha -1, beta 1.
int score(char[] board, char me, int alpha, int beta) {
  if (won(board, other(me))) return -1; // rakip az önce kazandı
  int best = -1;
  boolean full = true;
  for (int i = 0; i < 9; i++) {
    if (board[i] != '.') continue;
    full = false;
    board[i] = me;
    best = Math.max(best, -score(board, other(me), -beta, -alpha));
    board[i] = '.'; // geri al
    alpha = Math.max(alpha, best);
    if (alpha >= beta) break; // rakip buraya izin vermez
  }
  return full ? 0 : best;
}

// En iyi hamlenin karesi; tahta doluysa -1
int bestMove(char[] board, char me) {
  int move = -1, best = -2;
  for (int i = 0; i < 9; i++) {
    if (board[i] != '.') continue;
    board[i] = me;
    int value = -score(board, other(me), -1, 1);
    board[i] = '.';
    if (value > best) {
      best = value;
      move = i;
    }
  }
  return move;
}

// n taş var, her hamlede moves'tan biri kadar alınıyor, son taşı alan kazanıyor.
// Sıradaki oyuncu kazanır mı? O(n · hamle sayısı)
boolean firstWins(int n, int... moves) {
  var wins = new boolean[n + 1]; // 0 taş: önceki oyuncu kazandı
  for (int left = 1; left <= n; left++) {
    for (int m : moves) {
      if (m <= left && !wins[left - m]) wins[left] = true;
    }
  }
  return wins[n];
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  check(score(".........".toCharArray(), 'X', -1, 1) == 0); // iki taraf da hatasızsa berabere
  check(bestMove("XOXOO..X.".toCharArray(), 'X') == 5);
  check(score("XOXOO..X.".toCharArray(), 'X', -1, 1) == 0);
  check(bestMove("XX.OO....".toCharArray(), 'X') == 2); // hemen kazan
  check(bestMove("OO.X...X.".toCharArray(), 'X') == 2); // rakibi durdur
  check(bestMove("XOXXOOOXX".toCharArray(), 'O') == -1);

  check(!firstWins(4, 1, 2, 3));
  check(firstWins(21, 1, 2, 3));
  check(!firstWins(0, 1));
  check(!firstWins(7, 1, 4, 9)); // kare sayıda taş
  IO.println("tamam");
}
