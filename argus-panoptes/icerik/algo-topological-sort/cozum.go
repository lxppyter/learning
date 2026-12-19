package main

import (
	"fmt"
	"slices"
)

// Deps[a] = a'nın beklediği işler.
type Deps map[string][]string

// Paralel yapılabilecek dalgalar; döngü varsa ok = false. O(V + E)
// Go'da map sırası rastgeledir; aynı sonucu almak için dalgalar sıralanıyor.
func Waves(deps Deps) (out [][]string, ok bool) {
	waiting, blocks := map[string]int{}, map[string][]string{}
	for job, needs := range deps {
		waiting[job] = len(needs) // in-degree
		for _, b := range needs {
			blocks[b] = append(blocks[b], job) // b bitince sayısı düşecek işler
		}
	}
	ready := []string{}
	for job, n := range waiting {
		if n == 0 {
			ready = append(ready, job)
		}
	}
	done := 0
	for len(ready) > 0 {
		slices.Sort(ready)
		out = append(out, ready)
		done += len(ready)
		next := []string{}
		for _, job := range ready {
			for _, other := range blocks[job] {
				waiting[other]--
				if waiting[other] == 0 {
					next = append(next, other)
				}
			}
		}
		ready = next
	}
	return out, done == len(deps) // eksik kaldıysa döngü var
}

// Aynı iş DFS ile: bekledikleri bitince listeye yaz.
func TopoSortDFS(deps Deps) ([]string, bool) {
	const (
		working  = 1
		finished = 2
	)
	state, out := map[string]int{}, []string{}
	var visit func(string) bool
	visit = func(job string) bool {
		if state[job] != 0 {
			return state[job] == finished // hâlâ çalışılıyorsa döngü
		}
		state[job] = working
		for _, n := range deps[job] {
			if !visit(n) {
				return false
			}
		}
		state[job] = finished
		out = append(out, job)
		return true
	}
	for job := range deps {
		if !visit(job) {
			return nil, false
		}
	}
	return out, true
}

// --- deneme ---
func check(ok bool, msg string) {
	if !ok {
		panic(msg)
	}
}

// Belirli bir sırayı değil, kuralı kontrol et.
func valid(order []string, deps Deps) bool {
	for job, needs := range deps {
		for _, n := range needs {
			if slices.Index(order, n) >= slices.Index(order, job) {
				return false
			}
		}
	}
	return len(order) == len(deps)
}

func main() {
	deps := Deps{"uygulama": {"arayuz", "api"}, "arayuz": {"tasarim"}, "api": {"veri"}, "tasarim": {}, "veri": {}}
	w, ok := Waves(deps)
	check(ok && valid(slices.Concat(w...), deps), "Kahn")
	check(len(w) == 3 && slices.Equal(w[0], []string{"tasarim", "veri"}) && slices.Equal(w[1], []string{"api", "arayuz"}), "dalgalar")
	order, ok := TopoSortDFS(deps)
	check(ok && valid(order, deps), "DFS")

	deps["veri"] = []string{"uygulama"} // senaryodaki düğüm
	_, ok = Waves(deps)
	check(!ok, "Kahn döngüyü bulmalı")
	_, ok = TopoSortDFS(deps)
	check(!ok, "DFS döngüyü bulmalı")
	_, ok = Waves(Deps{})
	check(ok, "boş")
	fmt.Println("tamam")
}
