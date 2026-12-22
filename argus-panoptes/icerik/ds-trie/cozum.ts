import assert from "node:assert/strict";

class TrieNode {
  children = new Map<string, TrieNode>(); // harf → node
  isWord = false; // burada bir kelime bitiyor mu?
}

class Trie {
  private root = new TrieNode();

  // O(L)
  insert(word: string): void {
    let n = this.root;
    for (const ch of word) {
      let next = n.children.get(ch);
      if (!next) {
        next = new TrieNode();
        n.children.set(ch, next);
      }
      n = next;
    }
    n.isWord = true;
  }

  // Prefix'in node'unu döndürür; yol koparsa null. O(L)
  private walk(prefix: string): TrieNode | null {
    let n: TrieNode | undefined = this.root;
    for (const ch of prefix) {
      n = n.children.get(ch);
      if (!n) return null;
    }
    return n;
  }

  has(word: string): boolean {
    return this.walk(word)?.isWord ?? false;
  }

  hasPrefix(prefix: string): boolean {
    return this.walk(prefix) !== null;
  }

  // Prefix'in altındaki bütün kelimeleri alfabetik sırayla toplar (DFS).
  withPrefix(prefix: string): string[] {
    const start = this.walk(prefix);
    const out: string[] = [];
    const dfs = (n: TrieNode, path: string): void => {
      if (n.isWord) out.push(path);
      for (const ch of [...n.children.keys()].sort((a, b) => a.localeCompare(b, "tr"))) {
        dfs(n.children.get(ch)!, path + ch);
      }
    };
    if (start) dfs(start, prefix);
    return out;
  }
}

// --- deneme ---
const t = new Trie();
for (const w of ["istanbul", "istasyon", "istek", "izmir", "kar", "kara", "karpuz", "şeker"]) t.insert(w);

assert.deepEqual(t.withPrefix("ist"), ["istanbul", "istasyon", "istek"]);
assert.equal(t.has("ist"), false); // yol var ama işaret yok
assert.equal(t.hasPrefix("ist"), true);
assert.equal(t.has("kara"), true);
assert.equal(t.has("ka"), false);
assert.equal(t.hasPrefix("ka"), true);
assert.deepEqual(t.withPrefix("kar"), ["kar", "kara", "karpuz"]);
assert.deepEqual(t.withPrefix("şe"), ["şeker"]);
assert.deepEqual(t.withPrefix("x"), []);
console.log("tamam");
