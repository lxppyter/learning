// Path compression + union by size: işlem başına pratikte sabit süre.
static class UnionFind {
  private final int[] parent;
  private final int[] size;
  int count; // grup sayısı

  UnionFind(int n) {
    parent = IntStream.range(0, n).toArray(); // herkes kendi root'u
    size = new int[n];
    Arrays.fill(size, 1);
    count = n;
  }

  // Root'u bulur; yoldaki her elemanı doğrudan root'a bağlar. Döngüyle yazıldı.
  int find(int x) {
    int root = x;
    while (parent[root] != root) root = parent[root];
    while (parent[x] != root) {
      int next = parent[x];
      parent[x] = root;
      x = next;
    }
    return root;
  }

  // Zaten aynı gruptaysa false döner (undirected graph'ta cycle sinyali).
  boolean union(int a, int b) {
    int ra = find(a), rb = find(b);
    if (ra == rb) return false;
    if (size[ra] < size[rb]) { // küçük tree büyüğün altına
      int tmp = ra;
      ra = rb;
      rb = tmp;
    }
    parent[rb] = ra;
    size[ra] += size[rb];
    count--;
    return true;
  }

  boolean connected(int a, int b) {
    return find(a) == find(b);
  }
}

// Tree'ye eklenince cycle kapatan ilk edge (node'lar 1..n); yoksa null.
int[] redundantConnection(int[][] edges) {
  var uf = new UnionFind(edges.length + 1);
  for (int[] e : edges) if (!uf.union(e[0], e[1])) return e;
  return null;
}

// --- deneme: dersteki tablo ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  var uf = new UnionFind(6);
  uf.union(0, 1);
  uf.union(2, 3);
  uf.union(1, 3);
  check(uf.count == 3);
  check(uf.connected(0, 2));
  check(!uf.union(0, 3)); // zaten bağlı
  check(uf.count == 3);
  check(!uf.connected(4, 5));

  var five = new UnionFind(5);
  five.union(0, 1);
  five.union(1, 2);
  five.union(3, 4);
  five.union(2, 4);
  check(five.count == 1);

  check(Arrays.equals(redundantConnection(new int[][] {{1, 2}, {1, 3}, {2, 3}}), new int[] {2, 3}));
  check(Arrays.equals(
      redundantConnection(new int[][] {{1, 2}, {2, 3}, {3, 4}, {1, 4}, {1, 5}}), new int[] {1, 4}));

  // Uzun zincir: recursive olmayan find taşmaz.
  var big = new UnionFind(200_000);
  for (int i = 1; i < 200_000; i++) big.union(i - 1, i);
  check(big.count == 1);
  IO.println("tamam");
}
