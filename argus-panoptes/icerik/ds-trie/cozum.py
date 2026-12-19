class TrieNode:
    __slots__ = ("children", "is_word")

    def __init__(self):
        self.children = {}  # harf → node
        self.is_word = False  # burada bir kelime bitiyor mu?


class Trie:
    def __init__(self):
        self.root = TrieNode()

    def insert(self, word):  # O(L)
        n = self.root
        for ch in word:
            n = n.children.setdefault(ch, TrieNode())
        n.is_word = True

    def _walk(self, prefix):
        """Prefix'in node'unu döndürür; yol koparsa None. O(L)"""
        n = self.root
        for ch in prefix:
            n = n.children.get(ch)
            if n is None:
                return None
        return n

    def has(self, word):
        n = self._walk(word)
        return n is not None and n.is_word

    def has_prefix(self, prefix):
        return self._walk(prefix) is not None

    def with_prefix(self, prefix):
        """Prefix'in altındaki bütün kelimeleri sırayla toplar (DFS)."""
        out = []

        def dfs(n, path):
            if n.is_word:
                out.append(path)
            for ch in sorted(n.children):
                dfs(n.children[ch], path + ch)

        start = self._walk(prefix)
        if start is not None:
            dfs(start, prefix)
        return out


if __name__ == "__main__":
    t = Trie()
    for w in ["istanbul", "istasyon", "istek", "izmir", "kar", "kara", "karpuz", "şeker"]:
        t.insert(w)

    assert t.with_prefix("ist") == ["istanbul", "istasyon", "istek"]
    assert not t.has("ist")  # yol var ama işaret yok
    assert t.has_prefix("ist")
    assert t.has("kara") and not t.has("ka") and t.has_prefix("ka")
    assert t.with_prefix("kar") == ["kar", "kara", "karpuz"]
    assert t.with_prefix("şe") == ["şeker"]
    assert t.with_prefix("x") == []
    print("tamam")
