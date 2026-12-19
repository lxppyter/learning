// Kare matrix'i yerinde, saat yönünde 90° döndürür. O(n²) süre, O(1) alan
void rotate(int[][] m) {
  int n = m.length;
  for (int r = 0; r < n; r++) {
    for (int c = r + 1; c < n; c++) swap(m, r, c, c, r); // transpose
  }
  for (int r = 0; r < n; r++) {
    for (int c = 0; c < n / 2; c++) swap(m, r, c, r, n - 1 - c); // satırı ters çevir
  }
}

void swap(int[][] m, int r1, int c1, int r2, int c2) {
  int saved = m[r1][c1];
  m[r1][c1] = m[r2][c2];
  m[r2][c2] = saved;
}

// Dıştan içe dolanarak bütün hücreler. O(satır · sütun)
List<Integer> spiral(int[][] m) {
  var out = new ArrayList<Integer>();
  int top = 0, bottom = m.length - 1, left = 0, right = m[0].length - 1;
  while (top <= bottom && left <= right) {
    for (int c = left; c <= right; c++) out.add(m[top][c]);
    top++;
    for (int r = top; r <= bottom; r++) out.add(m[r][right]);
    right--;
    if (top <= bottom) for (int c = right; c >= left; c--) out.add(m[bottom][c]); // satır kaldıysa
    bottom--;
    if (left <= right) for (int r = bottom; r >= top; r--) out.add(m[r][left]); // sütun kaldıysa
    left++;
  }
  return out;
}

// (r, c)'nin dört komşusundaki değerler; matrix'in dışına çıkanlar atlanır
List<Integer> neighbours(int[][] m, int r, int c) {
  int[][] directions = {{-1, 0}, {0, 1}, {1, 0}, {0, -1}}; // yukarı, sağ, aşağı, sol
  var out = new ArrayList<Integer>();
  for (int[] d : directions) {
    int nr = r + d[0], nc = c + d[1];
    if (nr >= 0 && nr < m.length && nc >= 0 && nc < m[0].length) out.add(m[nr][nc]);
  }
  return out;
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  int[][] photo = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
  check(neighbours(photo, 1, 1).equals(List.of(2, 6, 8, 4)));
  check(neighbours(photo, 0, 0).equals(List.of(2, 4))); // köşede iki komşu var

  rotate(photo);
  check(Arrays.deepEquals(photo, new int[][] {{7, 4, 1}, {8, 5, 2}, {9, 6, 3}}));
  for (int i = 0; i < 3; i++) rotate(photo); // dört kez döndürünce başa döner
  check(Arrays.deepEquals(photo, new int[][] {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}}));

  int[][] wide = {{1, 2, 3, 4}, {5, 6, 7, 8}, {9, 10, 11, 12}};
  check(spiral(wide).equals(List.of(1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7)));
  check(spiral(new int[][] {{1, 2, 3}}).equals(List.of(1, 2, 3))); // tek satır iki kez okunmaz
  check(spiral(new int[][] {{1}, {2}, {3}}).equals(List.of(1, 2, 3)));
  IO.println("tamam");
}
