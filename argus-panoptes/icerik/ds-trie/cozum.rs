use std::collections::BTreeMap;

// Child'ları BTreeMap'te tutuyoruz: harfler sıralı gelir, listeleme alfabetik olur.
#[derive(Default)]
struct TrieNode {
    children: BTreeMap<char, TrieNode>, // harf → node
    is_word: bool,                      // burada bir kelime bitiyor mu?
}

#[derive(Default)]
struct Trie {
    root: TrieNode,
}

impl Trie {
    // O(L)
    fn insert(&mut self, word: &str) {
        let mut n = &mut self.root;
        for ch in word.chars() {
            n = n.children.entry(ch).or_default();
        }
        n.is_word = true;
    }

    // Prefix'in node'unu döndürür; yol koparsa None. O(L)
    fn walk(&self, prefix: &str) -> Option<&TrieNode> {
        let mut n = &self.root;
        for ch in prefix.chars() {
            n = n.children.get(&ch)?;
        }
        Some(n)
    }

    fn has(&self, word: &str) -> bool {
        self.walk(word).is_some_and(|n| n.is_word)
    }

    fn has_prefix(&self, prefix: &str) -> bool {
        self.walk(prefix).is_some()
    }

    // Prefix'in altındaki bütün kelimeleri sırayla toplar (DFS).
    fn with_prefix(&self, prefix: &str) -> Vec<String> {
        fn dfs(n: &TrieNode, path: &mut String, out: &mut Vec<String>) {
            if n.is_word {
                out.push(path.clone());
            }
            for (&ch, child) in &n.children {
                path.push(ch);
                dfs(child, path, out);
                path.pop();
            }
        }
        let mut out = Vec::new();
        if let Some(start) = self.walk(prefix) {
            dfs(start, &mut prefix.to_string(), &mut out);
        }
        out
    }
}

// --- deneme ---
fn main() {
    let mut t = Trie::default();
    for w in ["istanbul", "istasyon", "istek", "izmir", "kar", "kara", "karpuz", "şeker"] {
        t.insert(w);
    }
    assert_eq!(t.with_prefix("ist"), vec!["istanbul", "istasyon", "istek"]);
    assert!(!t.has("ist")); // yol var ama işaret yok
    assert!(t.has_prefix("ist"));
    assert!(t.has("kara") && !t.has("ka") && t.has_prefix("ka"));
    assert_eq!(t.with_prefix("kar"), vec!["kar", "kara", "karpuz"]);
    assert_eq!(t.with_prefix("şe"), vec!["şeker"]);
    assert!(t.with_prefix("x").is_empty());
    println!("tamam");
}
