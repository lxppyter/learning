#include <cassert>
#include <map>
#include <memory>
#include <print>
#include <string>
#include <vector>

using std::string, std::vector;

// UTF-8'de "ş" iki byte'tır; trie byte byte ilerlediği için yine doğru çalışır.
struct Node {
  std::map<unsigned char, std::unique_ptr<Node>> children; // byte → node, sıralı gezilir
  bool isWord = false;                                     // burada bir kelime bitiyor mu?
};

class Trie {
  Node root;

  // Prefix'in node'unu döndürür; yol koparsa nullptr. O(L)
  const Node* walk(const string& prefix) const {
    const Node* n = &root;
    for (unsigned char ch : prefix) {
      auto next = n->children.find(ch);
      if (next == n->children.end()) return nullptr;
      n = next->second.get();
    }
    return n;
  }

  static void collect(const Node& n, string& path, vector<string>& out) {
    if (n.isWord) out.push_back(path);
    for (const auto& [ch, child] : n.children) {
      path.push_back(ch);
      collect(*child, path, out);
      path.pop_back(); // geri al
    }
  }

public:
  // O(L)
  void insert(const string& word) {
    Node* n = &root;
    for (unsigned char ch : word) {
      auto& next = n->children[ch];
      if (!next) next = std::make_unique<Node>();
      n = next.get();
    }
    n->isWord = true;
  }

  bool has(const string& word) const {
    const Node* n = walk(word);
    return n && n->isWord;
  }

  bool hasPrefix(const string& prefix) const { return walk(prefix) != nullptr; }

  // Prefix'in altındaki bütün kelimeleri sıralı toplar (DFS).
  vector<string> withPrefix(string prefix) const {
    vector<string> out;
    if (const Node* start = walk(prefix)) collect(*start, prefix, out);
    return out;
  }
};

// --- deneme ---
int main() {
  Trie t;
  for (const char* w : {"istanbul", "istasyon", "istek", "izmir", "kar", "kara", "karpuz", "şeker"}) t.insert(w);

  assert((t.withPrefix("ist") == vector<string>{"istanbul", "istasyon", "istek"}));
  assert(!t.has("ist")); // yol var ama işaret yok
  assert(t.hasPrefix("ist"));
  assert(t.has("kara"));
  assert(!t.has("ka"));
  assert(t.hasPrefix("ka"));
  assert((t.withPrefix("kar") == vector<string>{"kar", "kara", "karpuz"}));
  assert((t.withPrefix("şe") == vector<string>{"şeker"}));
  assert(t.withPrefix("x").empty());
  std::println("tamam");
}
