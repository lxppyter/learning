#include <algorithm>
#include <cassert>
#include <print>
#include <utility>
#include <vector>

using std::vector;
using Matrix = vector<vector<int>>;

// Kare matrix'i yerinde, saat yönünde 90° döndürür. O(n²) süre, O(1) alan
void rotate(Matrix& m) {
  for (size_t r = 0; r < m.size(); r++) {
    for (size_t c = r + 1; c < m.size(); c++) std::swap(m[r][c], m[c][r]); // transpose
  }
  for (auto& row : m) std::ranges::reverse(row);
}

// Dıştan içe dolanarak bütün hücreler. O(satır · sütun)
vector<int> spiral(const Matrix& m) {
  vector<int> out;
  int top = 0, bottom = m.size() - 1, left = 0, right = m[0].size() - 1;
  while (top <= bottom && left <= right) {
    for (int c = left; c <= right; c++) out.push_back(m[top][c]);
    top++;
    for (int r = top; r <= bottom; r++) out.push_back(m[r][right]);
    right--;
    if (top <= bottom) for (int c = right; c >= left; c--) out.push_back(m[bottom][c]); // satır kaldıysa
    bottom--;
    if (left <= right) for (int r = bottom; r >= top; r--) out.push_back(m[r][left]); // sütun kaldıysa
    left++;
  }
  return out;
}

// (r, c)'nin dört komşusundaki değerler; matrix'in dışına çıkanlar atlanır
vector<int> neighbours(const Matrix& m, int r, int c) {
  int rows = m.size(), cols = m[0].size();
  vector<int> out;
  for (auto [dr, dc] : {std::pair{-1, 0}, {0, 1}, {1, 0}, {0, -1}}) { // yukarı, sağ, aşağı, sol
    int nr = r + dr, nc = c + dc;
    if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) out.push_back(m[nr][nc]);
  }
  return out;
}

// --- deneme ---
int main() {
  const Matrix original = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
  assert((neighbours(original, 1, 1) == vector<int>{2, 6, 8, 4}));
  assert((neighbours(original, 0, 0) == vector<int>{2, 4})); // köşede iki komşu var

  Matrix photo = original;
  rotate(photo);
  assert((photo == Matrix{{7, 4, 1}, {8, 5, 2}, {9, 6, 3}}));
  for (int i = 0; i < 3; i++) rotate(photo); // dört kez döndürünce başa döner
  assert(photo == original);

  Matrix wide = {{1, 2, 3, 4}, {5, 6, 7, 8}, {9, 10, 11, 12}};
  assert((spiral(wide) == vector<int>{1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7}));
  assert((spiral(Matrix(1, {1, 2, 3})) == vector<int>{1, 2, 3})); // tek satır iki kez okunmaz
  assert((spiral(Matrix(3, {7})) == vector<int>{7, 7, 7}));
  std::println("tamam");
}
