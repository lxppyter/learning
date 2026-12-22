package main

import (
	"fmt"
	"slices"
)

type TrieNode struct {
	children map[rune]*TrieNode // harf → node
	isWord   bool               // burada bir kelime bitiyor mu?
}

func newNode() *TrieNode { return &TrieNode{children: map[rune]*TrieNode{}} }

type Trie struct{ root *TrieNode }

func NewTrie() *Trie { return &Trie{root: newNode()} }

// O(L). range ile rune rune geziyoruz: "ş" iki bayttır.
func (t *Trie) Insert(word string) {
	n := t.root
	for _, ch := range word {
		next, ok := n.children[ch]
		if !ok {
			next = newNode()
			n.children[ch] = next
		}
		n = next
	}
	n.isWord = true
}

// Prefix'in node'unu döndürür; yol koparsa nil. O(L)
func (t *Trie) walk(prefix string) *TrieNode {
	n := t.root
	for _, ch := range prefix {
		n = n.children[ch]
		if n == nil {
			return nil
		}
	}
	return n
}

func (t *Trie) Has(word string) bool {
	n := t.walk(word)
	return n != nil && n.isWord
}

func (t *Trie) HasPrefix(prefix string) bool { return t.walk(prefix) != nil }

// Prefix'in altındaki bütün kelimeleri sırayla toplar (DFS).
func (t *Trie) WithPrefix(prefix string) []string {
	out := []string{}
	var dfs func(n *TrieNode, path []rune)
	dfs = func(n *TrieNode, path []rune) {
		if n.isWord {
			out = append(out, string(path))
		}
		keys := make([]rune, 0, len(n.children))
		for ch := range n.children {
			keys = append(keys, ch)
		}
		slices.Sort(keys) // map sırasız; sırayı biz veriyoruz
		for _, ch := range keys {
			dfs(n.children[ch], append(slices.Clone(path), ch))
		}
	}
	if start := t.walk(prefix); start != nil {
		dfs(start, []rune(prefix))
	}
	return out
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	t := NewTrie()
	for _, w := range []string{"istanbul", "istasyon", "istek", "izmir", "kar", "kara", "karpuz", "şeker"} {
		t.Insert(w)
	}
	check(slices.Equal(t.WithPrefix("ist"), []string{"istanbul", "istasyon", "istek"}), "ist")
	check(!t.Has("ist"), "ist kelime değil") // yol var ama işaret yok
	check(t.HasPrefix("ist"), "ist prefix")
	check(t.Has("kara") && !t.Has("ka") && t.HasPrefix("ka"), "kara")
	check(slices.Equal(t.WithPrefix("kar"), []string{"kar", "kara", "karpuz"}), "kar")
	check(slices.Equal(t.WithPrefix("şe"), []string{"şeker"}), "şe")
	check(len(t.WithPrefix("x")) == 0, "x")
	fmt.Println("tamam")
}
