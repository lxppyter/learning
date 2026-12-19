import assert from "node:assert/strict";

type Player = "X" | "O";
type Board = string[]; // 9 kare, boş olan "."

const LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // satırlar
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // sütunlar
  [0, 4, 8], [2, 4, 6],
];
const other = (p: Player): Player => (p === "X" ? "O" : "X");
const won = (board: Board, p: Player) => LINES.some((line) => line.every((i) => board[i] === p));

// Sırası gelen oyuncu için sonuç: 1 kazanç, 0 beraberlik, -1 kayıp
function score(board: Board, me: Player, alpha = -1, beta = 1): number {
  if (won(board, other(me))) return -1; // rakip az önce kazandı
  if (!board.includes(".")) return 0;
  let best = -1;
  for (let i = 0; i < 9; i++) {
    if (board[i] !== ".") continue;
    board[i] = me;
    best = Math.max(best, 0 - score(board, other(me), -beta, -alpha)); // 0 eksi: -0 olmasın
    board[i] = "."; // geri al
    alpha = Math.max(alpha, best);
    if (alpha >= beta) break; // rakip buraya izin vermez
  }
  return best;
}

// En iyi hamlenin karesi; tahta doluysa -1
function bestMove(board: Board, me: Player): number {
  let move = -1;
  let best = -2;
  for (let i = 0; i < 9; i++) {
    if (board[i] !== ".") continue;
    board[i] = me;
    const value = 0 - score(board, other(me));
    board[i] = ".";
    if (value > best) [best, move] = [value, i];
  }
  return move;
}

// n taş var, her hamlede moves'tan biri kadar alınıyor, son taşı alan kazanıyor.
// Sıradaki oyuncu kazanır mı? O(n · hamle sayısı)
function firstWins(n: number, moves: number[]): boolean {
  const wins = [false]; // taş kalmadı: önceki oyuncu kazandı
  for (let left = 1; left <= n; left++) {
    wins.push(moves.some((m) => m <= left && !wins[left - m]));
  }
  return wins[n];
}

// --- deneme ---
assert.equal(score([..."........."], "X"), 0); // iki taraf da hatasızsa berabere
assert.equal(bestMove([..."XOXOO..X."], "X"), 5);
assert.equal(score([..."XOXOO..X."], "X"), 0);
assert.equal(bestMove([..."XX.OO...."], "X"), 2); // hemen kazan
assert.equal(bestMove([..."OO.X...X."], "X"), 2); // rakibi durdur
assert.equal(bestMove([..."XOXXOOOXX"], "O"), -1);

assert.equal(firstWins(4, [1, 2, 3]), false);
assert.equal(firstWins(21, [1, 2, 3]), true);
assert.equal(firstWins(0, [1]), false);
assert.equal(firstWins(7, [1, 4, 9]), false); // kare sayıda taş
console.log("tamam");
