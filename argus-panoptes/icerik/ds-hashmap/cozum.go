package main

import (
	"fmt"
	"slices"
	"strconv"
)

type entry[V any] struct {
	key   string
	value V
}

// Separate chaining ile hash table. Anahtarlar metin.
type HashTable[V any] struct {
	buckets [][]entry[V]
	Size    int
}

func NewHashTable[V any](capacity int) *HashTable[V] {
	return &HashTable[V]{buckets: make([][]entry[V], capacity)}
}

// FNV-1a: basit ve iyi dağıtan bir metin hash'i (32 bit).
func hash(key string) uint32 {
	h := uint32(0x811c9dc5)
	for i := 0; i < len(key); i++ {
		h ^= uint32(key[i])
		h *= 0x01000193
	}
	return h
}

func (t *HashTable[V]) index(key string) int { return int(hash(key) % uint32(len(t.buckets))) }

// Ortalama O(1)
func (t *HashTable[V]) Set(key string, value V) {
	i := t.index(key)
	for j := range t.buckets[i] {
		if t.buckets[i][j].key == key {
			t.buckets[i][j].value = value // anahtar varsa değeri güncelle
			return
		}
	}
	t.buckets[i] = append(t.buckets[i], entry[V]{key, value})
	t.Size++
	if float64(t.Size)/float64(len(t.buckets)) > 0.75 {
		t.rehash()
	}
}

// Ortalama O(1)
func (t *HashTable[V]) Get(key string) (v V, ok bool) {
	for _, e := range t.buckets[t.index(key)] {
		if e.key == key {
			return e.value, true
		}
	}
	return v, false
}

// Ortalama O(1)
func (t *HashTable[V]) Delete(key string) bool {
	i := t.index(key)
	for j, e := range t.buckets[i] {
		if e.key == key {
			t.buckets[i] = slices.Delete(t.buckets[i], j, j+1)
			t.Size--
			return true
		}
	}
	return false
}

// İki katına büyü ve her anahtarı yeni yuva sayısına göre yeniden yerleştir.
func (t *HashTable[V]) rehash() {
	old := t.buckets
	t.buckets = make([][]entry[V], len(old)*2)
	for _, b := range old {
		for _, e := range b {
			i := t.index(e.key)
			t.buckets[i] = append(t.buckets[i], e)
		}
	}
}

// Hash table (map) ile Two Sum: O(n).
func TwoSum(nums []int, target int) []int {
	seen := map[int]int{} // değer → index
	for i, x := range nums {
		if j, ok := seen[target-x]; ok {
			return []int{j, i}
		}
		seen[x] = i
	}
	return nil
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func main() {
	t := NewHashTable[int](4)
	t.Set("elma", 3)
	t.Set("armut", 5)
	t.Set("kiraz", 8)
	t.Set("elma", 4) // güncelleme, yeni eleman değil
	check(t.Size == 3, "size 3")
	v, ok := t.Get("elma")
	check(ok && v == 4, "elma 4")
	_, ok = t.Get("muz")
	check(!ok, "muz yok")
	check(len(t.buckets) == 4, "3/4 = 0,75: eşik aşılmadı")
	t.Set("üzüm", 2)
	check(len(t.buckets) == 8, "4/4 > 0,75: iki katına büyüdü")
	check(t.Delete("armut"), "armut silindi")
	_, ok = t.Get("armut")
	check(!ok, "armut yok")
	for i := 0; i < 1000; i++ {
		t.Set("k"+strconv.Itoa(i), i)
	}
	for i := 0; i < 1000; i++ {
		v, ok := t.Get("k" + strconv.Itoa(i))
		check(ok && v == i, "k"+strconv.Itoa(i))
	}
	check(t.Size == 1003, "size 1003")

	check(slices.Equal(TwoSum([]int{2, 7, 11, 15}, 9), []int{0, 1}), "twosum 1")
	check(slices.Equal(TwoSum([]int{3, 2, 4}, 6), []int{1, 2}), "twosum 2")
	check(TwoSum([]int{1, 2}, 7) == nil, "twosum yok")
	fmt.Println("tamam")
}
