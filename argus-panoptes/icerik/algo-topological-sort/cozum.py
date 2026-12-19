from collections import defaultdict


def waves(deps):
    """deps[a] = a'nın beklediği işler. Paralel dalgalar; döngü varsa None. O(V + E)"""
    waiting = {job: len(needs) for job, needs in deps.items()}  # in-degree
    blocks = defaultdict(list)  # b bitince sayısı düşecek işler
    for job, needs in deps.items():
        for b in needs:
            blocks[b].append(job)

    out, ready = [], [j for j, n in waiting.items() if n == 0]
    while ready:
        out.append(ready)
        nxt = []
        for job in ready:
            for other in blocks[job]:
                waiting[other] -= 1
                if waiting[other] == 0:
                    nxt.append(other)
        ready = nxt
    done = sum(len(w) for w in out)
    return out if done == len(deps) else None  # eksik kaldıysa döngü var


def topo_sort(deps):
    w = waves(deps)
    return None if w is None else [job for wave in w for job in wave]


def topo_sort_dfs(deps):
    """Aynı iş DFS ile: bekledikleri bitince listeye yaz."""
    state, out = {}, []

    def visit(job):
        if job in state:
            return state[job] == "bitti"  # "çalışılıyor" ise döngü
        state[job] = "çalışılıyor"
        if not all(visit(n) for n in deps[job]):
            return False
        state[job] = "bitti"
        out.append(job)
        return True

    return out if all(visit(j) for j in deps) else None


if __name__ == "__main__":
    deps = {"uygulama": ["arayuz", "api"], "arayuz": ["tasarim"], "api": ["veri"], "tasarim": [], "veri": []}

    def valid(order):  # belirli bir sırayı değil, kuralı kontrol et
        return len(order) == len(deps) and all(order.index(n) < order.index(j) for j in deps for n in deps[j])

    assert valid(topo_sort(deps))
    assert valid(topo_sort_dfs(deps))
    assert waves(deps) == [["tasarim", "veri"], ["arayuz", "api"], ["uygulama"]]

    broken = {**deps, "veri": ["uygulama"]}  # senaryodaki düğüm
    assert topo_sort(broken) is None
    assert topo_sort_dfs(broken) is None
    assert topo_sort({}) == []
    print("tamam")
