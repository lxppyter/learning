// deps.get(a) = a'nın beklediği işler.
// Paralel yapılabilecek dalgalar; cycle varsa null. O(V + E)
List<List<String>> waves(Map<String, List<String>> deps) {
  var waiting = new TreeMap<String, Integer>(); // in-degree; TreeMap: hep aynı sırayla gezilir
  var blocks = new HashMap<String, List<String>>(); // b bitince sayısı düşecek işler
  deps.forEach((job, needs) -> {
    waiting.put(job, needs.size());
    for (String b : needs) blocks.computeIfAbsent(b, _ -> new ArrayList<>()).add(job);
  });
  var out = new ArrayList<List<String>>();
  var ready = waiting.keySet().stream().filter(j -> waiting.get(j) == 0).toList();
  int done = 0;
  while (!ready.isEmpty()) {
    out.add(ready);
    done += ready.size();
    var next = new ArrayList<String>();
    for (String job : ready) {
      for (String other : blocks.getOrDefault(job, List.of())) {
        if (waiting.merge(other, -1, Integer::sum) == 0) next.add(other);
      }
    }
    ready = next;
  }
  return done == waiting.size() ? out : null; // eksik kaldıysa cycle var
}

List<String> topoSort(Map<String, List<String>> deps) {
  var waves = waves(deps);
  return waves == null ? null : waves.stream().flatMap(List::stream).toList();
}

// Aynı iş DFS ile: bekledikleri bitince listeye yaz.
enum State { RUNNING, DONE }

boolean visit(Map<String, List<String>> deps, String job, Map<String, State> state, List<String> out) {
  if (state.get(job) == State.DONE) return true;
  if (state.get(job) == State.RUNNING) return false; // cycle
  state.put(job, State.RUNNING);
  for (String need : deps.get(job)) if (!visit(deps, need, state, out)) return false;
  state.put(job, State.DONE);
  out.add(job);
  return true;
}

List<String> topoSortDfs(Map<String, List<String>> deps) {
  var state = new HashMap<String, State>();
  var out = new ArrayList<String>();
  for (String job : deps.keySet()) if (!visit(deps, job, state, out)) return null;
  return out;
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

// Belirli bir sırayı değil, kuralı kontrol et.
boolean valid(Map<String, List<String>> deps, List<String> order) {
  if (order == null || order.size() != deps.size()) return false;
  return deps.entrySet().stream().allMatch(e ->
      e.getValue().stream().allMatch(need -> order.indexOf(need) < order.indexOf(e.getKey())));
}

void main() {
  var deps = new HashMap<String, List<String>>(Map.of(
      "uygulama", List.of("arayuz", "api"), "arayuz", List.of("tasarim"), "api", List.of("veri"),
      "tasarim", List.of(), "veri", List.of()));
  check(valid(deps, topoSort(deps)));
  check(valid(deps, topoSortDfs(deps)));
  check(waves(deps).equals(List.of(List.of("tasarim", "veri"), List.of("arayuz", "api"), List.of("uygulama"))));

  deps.put("veri", List.of("uygulama")); // senaryodaki node
  check(topoSort(deps) == null);
  check(topoSortDfs(deps) == null);
  check(topoSort(Map.of()).isEmpty());
  IO.println("tamam");
}
