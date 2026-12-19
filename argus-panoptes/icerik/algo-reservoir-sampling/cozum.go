package main

import (
	"fmt"
	"iter"
	"math/rand/v2"
	"slices"
)

// Uzunluğu bilinmeyen akıştan eşit şansla k eleman. O(n), bellek O(k)
func Sample[T any](stream iter.Seq[T], k int) []T {
	chosen := []T{}
	seen := 0
	for item := range stream {
		seen++
		if len(chosen) < k {
			chosen = append(chosen, item) // yer var
			continue
		}
		if spot := rand.IntN(seen); spot < k { // k / seen ihtimalle girer
			chosen[spot] = item
		}
	}
	return chosen
}

// Fisher-Yates: listeyi yerinde karıştırır. O(n)
func Shuffle[T any](list []T) {
	for i := len(list) - 1; i > 0; i-- {
		j := rand.IntN(i + 1) // henüz yerleşmeyenlerden biri
		list[i], list[j] = list[j], list[i]
	}
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

func near(got, want, slack int) bool {
	return got > want-slack && got < want+slack
}

func main() {
	short := []int{1, 2}
	check(slices.Equal(Sample(slices.Values(short), 5), short), "akış kısa: hepsi")
	check(len(Sample(slices.Values([]int{}), 3)) == 0, "boş akış")

	// 5 elemandan 2'si: her biri denemelerin 2/5'inde seçilmeli
	five := []int{0, 1, 2, 3, 4}
	var picked [5]int
	for range 50_000 {
		for _, x := range Sample(slices.Values(five), 2) {
			picked[x]++
		}
	}
	for _, times := range picked {
		check(near(times, 20_000, 1_000), "eşit şans")
	}

	// 3 elemanın 6 sıralaması eşit sıklıkta çıkmalı
	orders := map[string]int{}
	for range 60_000 {
		letters := []byte("abc")
		Shuffle(letters)
		orders[string(letters)]++
	}
	check(len(orders) == 6, "6 sıralama")
	for _, times := range orders {
		check(near(times, 10_000, 900), "sıralamalar eşit")
	}
	fmt.Println("tamam")
}
