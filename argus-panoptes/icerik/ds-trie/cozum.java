static class Node {
  final Map<Character, Node> children = new TreeMap<>(); // harf → node, sıralı gezilir
  boolean isWord = false; // burada bir kelime bitiyor mu?
}

static class Trie {
  private final Node root = new Node();

  // O(L)
  void insert(String word) {
    Node n = root;
    for (char ch : word.toCharArray()) n = n.children.computeIfAbsent(ch, _ -> new Node());
    n.isWord = true;
  }

  // Prefix'in node'unu döndürür; yol koparsa null. O(L)
  private Node walk(String prefix) {
    Node n = root;
    for (char ch : prefix.toCharArray()) {
      n = n.children.get(ch);
      if (n == null) return null;
    }
    return n;
  }

  boolean has(String word) {
    Node n = walk(word);
    return n != null && n.isWord;
  }

  boolean hasPrefix(String prefix) {
    return walk(prefix) != null;
  }

  // Prefix'in altındaki bütün kelimeleri sıralı toplar (DFS).
  List<String> withPrefix(String prefix) {
    var out = new ArrayList<String>();
    Node start = walk(prefix);
    if (start != null) collect(start, new StringBuilder(prefix), out);
    return out;
  }

  private void collect(Node n, StringBuilder path, List<String> out) {
    if (n.isWord) out.add(path.toString());
    n.children.forEach((ch, child) -> {
      path.append(ch);
      collect(child, path, out);
      path.setLength(path.length() - 1); // geri al
    });
  }
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  var t = new Trie();
  for (String w : List.of("istanbul", "istasyon", "istek", "izmir", "kar", "kara", "karpuz", "şeker")) t.insert(w);

  check(t.withPrefix("ist").equals(List.of("istanbul", "istasyon", "istek")));
  check(!t.has("ist")); // yol var ama işaret yok
  check(t.hasPrefix("ist"));
  check(t.has("kara"));
  check(!t.has("ka"));
  check(t.hasPrefix("ka"));
  check(t.withPrefix("kar").equals(List.of("kar", "kara", "karpuz")));
  check(t.withPrefix("şe").equals(List.of("şeker")));
  check(t.withPrefix("x").isEmpty());
  IO.println("tamam");
}
