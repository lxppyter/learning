#include <algorithm>
#include <atomic>
#include <cassert>
#include <condition_variable>
#include <mutex>
#include <print>
#include <queue>
#include <string>
#include <thread>
#include <unordered_map>
#include <vector>

class Seats {
  std::mutex mutex;
  std::unordered_map<int, std::string> owners;

 public:
  // Koltuk boşsa satar. Bakmak ve yazmak aynı lock'un içinde
  bool book(int seat, const std::string& person) {
    std::lock_guard lock(mutex); // fonksiyon bitince kendiliğinden bırakılır
    return owners.try_emplace(seat, person).second;
  }
};

// Doluyken koyanı, boşken alanı bekleten queue
template <typename T>
class BoundedQueue {
  std::mutex mutex;
  std::condition_variable changed;
  std::queue<T> items;
  size_t capacity;

 public:
  size_t peak = 0; // en kalabalık an

  explicit BoundedQueue(size_t capacity) : capacity(capacity) {}

  void put(T item) {
    std::unique_lock lock(mutex);
    while (items.size() == capacity) changed.wait(lock); // lock'u bırakıp uyur
    items.push(std::move(item));
    peak = std::max(peak, items.size());
    changed.notify_all();
  }

  T take() {
    std::unique_lock lock(mutex);
    while (items.empty()) changed.wait(lock); // uyanınca yeniden bak
    T item = std::move(items.front());
    items.pop();
    changed.notify_all();
    return item;
  }
};

// --- deneme ---
int main() {
  // 8 kişi aynı 100 koltuğu almaya çalışıyor: her koltuk bir kez satılmalı
  Seats seats;
  std::atomic<int> sold = 0;
  {
    std::vector<std::jthread> buyers; // blok bitince hepsi beklenir
    for (int p = 0; p < 8; p++) {
      buyers.emplace_back([&, p] {
        for (int seat = 0; seat < 100; seat++) sold += seats.book(seat, std::to_string(p));
      });
    }
  }
  assert(sold == 100);

  // 3 producer 1'den 1000'e kadar koyuyor, 2 consumer alıyor
  BoundedQueue<int> queue(5);
  std::atomic<int> total = 0;
  {
    std::vector<std::jthread> workers;
    for (int p = 0; p < 3; p++) {
      workers.emplace_back([&] {
        for (int i = 1; i <= 1000; i++) queue.put(i);
      });
    }
    for (int c = 0; c < 2; c++) {
      workers.emplace_back([&] {
        for (int i = 0; i < 1500; i++) total += queue.take();
      });
    }
  }
  assert(total == 3 * 500'500);
  assert(queue.peak <= 5);
  std::println("tamam");
}
