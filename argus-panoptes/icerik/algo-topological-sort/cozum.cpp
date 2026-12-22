#include <algorithm>
#include <cassert>
#include <map>
#include <optional>
#include <print>
#include <string>
#include <vector>

using std::map, std::optional, std::string, std::vector;

// deps[a] = a'nın beklediği işler.
using Deps = map<string, vector<string>>;

// Paralel yapılabilecek dalgalar; cycle varsa boş. O(V + E)
optional<vector<vector<string>>> waves(const Deps& deps) {
  map<string, int> waiting;           // in-degree
  map<string, vector<string>> blocks; // b bitince sayısı düşecek işler
  for (const auto& [job, needs] : deps) {
    waiting[job] = needs.size();
    for (const string& b : needs) blocks[b].push_back(job);
  }
  vector<vector<string>> out;
  vector<string> ready;
  for (const auto& [job, count] : waiting) if (count == 0) ready.push_back(job);
  size_t done = 0;
  while (!ready.empty()) {
    out.push_back(ready);
    done += ready.size();
    vector<string> next;
    for (const string& job : ready) {
      for (const string& other : blocks[job]) {
        if (--waiting[other] == 0) next.push_back(other);
      }
    }
    ready = std::move(next);
  }
  if (done != waiting.size()) return std::nullopt; // eksik kaldıysa cycle var
  return out;
}

optional<vector<string>> topoSort(const Deps& deps) {
  auto w = waves(deps);
  if (!w) return std::nullopt;
  vector<string> out;
  for (const auto& wave : *w) out.insert(out.end(), wave.begin(), wave.end());
  return out;
}

// Aynı iş DFS ile: bekledikleri bitince listeye yaz.
enum class State { none, running, done };

bool visit(const Deps& deps, const string& job, map<string, State>& state, vector<string>& out) {
  if (state[job] == State::done) return true;
  if (state[job] == State::running) return false; // cycle
  state[job] = State::running;
  for (const string& need : deps.at(job)) if (!visit(deps, need, state, out)) return false;
  state[job] = State::done;
  out.push_back(job);
  return true;
}

optional<vector<string>> topoSortDfs(const Deps& deps) {
  map<string, State> state;
  vector<string> out;
  for (const auto& [job, _] : deps) if (!visit(deps, job, state, out)) return std::nullopt;
  return out;
}

// --- deneme ---
// Belirli bir sırayı değil, kuralı kontrol et.
bool valid(const Deps& deps, const optional<vector<string>>& order) {
  if (!order || order->size() != deps.size()) return false;
  auto at = [&](const string& job) { return std::ranges::find(*order, job); };
  for (const auto& [job, needs] : deps)
    for (const string& need : needs) if (at(need) >= at(job)) return false;
  return true;
}

int main() {
  Deps deps{{"uygulama", {"arayuz", "api"}}, {"arayuz", {"tasarim"}}, {"api", {"veri"}}, {"tasarim", {}}, {"veri", {}}};
  assert(valid(deps, topoSort(deps)));
  assert(valid(deps, topoSortDfs(deps)));
  // map anahtarları alfabetik gezer: aynı dalgadakiler o sırayla çıkar
  assert((waves(deps) == vector<vector<string>>{{"tasarim", "veri"}, {"arayuz", "api"}, {"uygulama"}}));

  deps["veri"] = {"uygulama"}; // senaryodaki node
  assert(!topoSort(deps));
  assert(!topoSortDfs(deps));
  assert(topoSort({})->empty());
  std::println("tamam");
}
