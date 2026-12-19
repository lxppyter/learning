#include <cassert>
#include <print>
#include <vector>

using std::vector;

struct Node {
  int val;
  Node* next = nullptr;
};

// Cycle'ın başladığı node; cycle yoksa nullptr. O(n) süre, O(1) alan
Node* cycleStart(Node* head) {
  Node* slow = head;
  Node* fast = head;
  while (fast && fast->next) {
    slow = slow->next;
    fast = fast->next->next;
    if (slow == fast) { // cycle var; girişini bul
      Node* p = head;
      while (p != slow) {
        p = p->next;
        slow = slow->next;
      }
      return p;
    }
  }
  return nullptr; // hızlı olan sona vardı
}

// Ortadaki node; çift uzunlukta ikinci orta.
Node* middle(Node* head) {
  Node* slow = head;
  Node* fast = head;
  while (fast && fast->next) {
    slow = slow->next;
    fast = fast->next->next;
  }
  return slow;
}

int squareSum(int x) {
  int sum = 0;
  for (; x > 0; x /= 10) sum += (x % 10) * (x % 10);
  return sum;
}

// Rakam kareleri toplamı 1'e ulaşıyor mu? Liste yok, ama yol var.
bool isHappy(int n) {
  int slow = n, fast = n;
  do {
    slow = squareSum(slow);
    fast = squareSum(squareSum(fast));
  } while (slow != fast);
  return slow == 1; // 1 kendine döner, o da bir cycle'dır
}

// 1..n arası değerli n + 1 eleman: tekrar eden değer, i -> a[i] yolunun cycle girişi.
int findDuplicate(const vector<int>& a) {
  int slow = a[0], fast = a[a[0]];
  while (slow != fast) {
    slow = a[slow];
    fast = a[a[fast]];
  }
  for (slow = 0; slow != fast;) {
    slow = a[slow];
    fast = a[fast];
  }
  return slow;
}

// --- deneme ---
// Node'ların sahibi vector; pointer'lar yalnızca gösterir.
vector<Node> build(int n) {
  vector<Node> nodes(n);
  for (int i = 0; i < n; i++) nodes[i] = {i + 1, i + 1 < n ? &nodes[i + 1] : nullptr};
  return nodes;
}

int main() {
  vector<Node> ring = build(5), line = build(5), four = build(4);
  ring[4].next = &ring[2]; // 5 -> 3
  assert(cycleStart(&ring[0])->val == 3);
  assert(cycleStart(&line[0]) == nullptr);
  assert(cycleStart(nullptr) == nullptr);
  Node self{1};
  self.next = &self;
  assert(cycleStart(&self) == &self);

  assert(middle(&line[0])->val == 3);
  assert(middle(&four[0])->val == 3);
  assert(middle(nullptr) == nullptr);

  assert(isHappy(19));
  assert(!isHappy(2));
  assert((findDuplicate({1, 3, 4, 2, 2}) == 2));
  assert((findDuplicate({3, 1, 3, 4, 2}) == 3));
  std::println("tamam");
}
