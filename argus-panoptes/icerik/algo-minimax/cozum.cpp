#include <algorithm>
#include <array>
#include <cassert>
#include <print>
#include <string>
#include <vector>

using std::string; // tahta: 9 kare, boş olan '.'

constexpr std::array<std::array<int, 3>, 8> LINES{{
    {0, 1, 2}, {3, 4, 5}, {6, 7, 8}, // satırlar
    {0, 3, 6}, {1, 4, 7}, {2, 5, 8}, // sütunlar
    {0, 4, 8}, {2, 4, 6},
}};

char other(char player) { return player == 'X' ? 'O' : 'X'; }

bool won(const string& board, char player) {
  return std::ranges::any_of(LINES, [&](const auto& line) {
    return std::ranges::all_of(line, [&](int i) { return board[i] == player; });
  });
}

// Sırası gelen oyuncu için sonuç: 1 kazanç, 0 beraberlik, -1 kayıp
int score(string& board, char me, int alpha = -1, int beta = 1) {
  if (won(board, other(me))) return -1; // rakip az önce kazandı
  if (!board.contains('.')) return 0;
  int best = -1;
  for (char& square : board) {
    if (square != '.') continue;
    square = me;
    best = std::max(best, -score(board, other(me), -beta, -alpha));
    square = '.'; // geri al
    alpha = std::max(alpha, best);
    if (alpha >= beta) break; // rakip buraya izin vermez
  }
  return best;
}

// En iyi hamlenin karesi; tahta doluysa -1
int bestMove(string board, char me) {
  int move = -1, best = -2;
  for (int i = 0; i < 9; i++) {
    if (board[i] != '.') continue;
    board[i] = me;
    int value = -score(board, other(me));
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
bool firstWins(int n, const std::vector<int>& moves) {
  std::vector<bool> wins(n + 1); // 0 taş: önceki oyuncu kazandı
  for (int left = 1; left <= n; left++) {
    wins[left] = std::ranges::any_of(moves, [&](int m) { return m <= left && !wins[left - m]; });
  }
  return wins[n];
}

// --- deneme ---
int main() {
  string empty(9, '.'), middle = "XOXOO..X.";
  assert(score(empty, 'X') == 0); // iki taraf da hatasızsa berabere
  assert(bestMove(middle, 'X') == 5);
  assert(score(middle, 'X') == 0);
  assert(bestMove("XX.OO....", 'X') == 2); // hemen kazan
  assert(bestMove("OO.X...X.", 'X') == 2); // rakibi durdur
  assert(bestMove("XOXXOOOXX", 'O') == -1);

  assert(!firstWins(4, {1, 2, 3}));
  assert(firstWins(21, {1, 2, 3}));
  assert(!firstWins(0, {1}));
  assert(!firstWins(7, {1, 4, 9})); // kare sayıda taş
  std::println("tamam");
}
