import threading
from collections import deque


class Seats:
    def __init__(self):
        self.owners = {}
        self.lock = threading.Lock()

    def book(self, seat, person):
        """Koltuk boşsa satar. Bakmak ve yazmak aynı lock'un içinde"""
        with self.lock:
            if seat in self.owners:
                return False
            self.owners[seat] = person
            return True


class BoundedQueue:
    """Doluyken koyanı, boşken alanı bekleten queue"""

    def __init__(self, capacity):
        self.capacity = capacity
        self.items = deque()
        self.changed = threading.Condition()  # içinde kendi lock'u var
        self.peak = 0  # en kalabalık an

    def put(self, item):
        with self.changed:
            while len(self.items) == self.capacity:
                self.changed.wait()  # lock'u bırakıp uyur
            self.items.append(item)
            self.peak = max(self.peak, len(self.items))
            self.changed.notify_all()

    def take(self):
        with self.changed:
            while not self.items:  # uyanınca yeniden bak
                self.changed.wait()
            item = self.items.popleft()
            self.changed.notify_all()
            return item


def run_all(tasks):
    threads = [threading.Thread(target=task) for task in tasks]
    for t in threads:
        t.start()
    for t in threads:
        t.join()


if __name__ == "__main__":
    # 8 kişi aynı 100 koltuğu almaya çalışıyor: her koltuk bir kez satılmalı
    seats, sold = Seats(), []

    def buyer():
        for seat in range(100):
            if seats.book(seat, threading.current_thread().name):
                sold.append(seat)

    run_all([buyer] * 8)
    assert sorted(sold) == list(range(100))

    # 3 producer 1'den 1000'e kadar koyuyor, 2 consumer alıyor
    queue, sums = BoundedQueue(5), []

    def producer():
        for i in range(1, 1001):
            queue.put(i)

    def consumer():
        sums.append(sum(queue.take() for _ in range(1500)))

    run_all([producer] * 3 + [consumer] * 2)
    assert sum(sums) == 3 * 500_500
    assert queue.peak <= 5
    print("tamam")
