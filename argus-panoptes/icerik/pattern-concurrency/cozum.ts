import assert from "node:assert/strict";
import { setImmediate as pause } from "node:timers/promises";

// Tek thread'de bile her await, başkasının araya girebileceği bir noktadır.

// Verilen işleri sırayla çalıştırır: biri bitmeden öbürü başlamaz
class Lock {
  private last: Promise<unknown> = Promise.resolve();

  run<T>(task: () => Promise<T>): Promise<T> {
    const result = this.last.then(task);
    this.last = result.catch(() => {}); // hata olsa da sıradaki devam eder
    return result;
  }
}

class Seats {
  private owners = new Map<number, string>();
  private lock = new Lock();

  // Koltuk boşsa satar. Bakmak ve yazmak aynı lock'un içinde
  book(seat: number, person: string): Promise<boolean> {
    return this.lock.run(async () => {
      if (this.owners.has(seat)) return false;
      await pause(); // ödeme gibi bir bekleme
      this.owners.set(seat, person);
      return true;
    });
  }
}

// Doluyken koyanı, boşken alanı bekleten queue
class BoundedQueue<T> {
  private items: T[] = [];
  private waiting: (() => void)[] = [];
  private capacity: number;
  peak = 0; // en kalabalık an

  constructor(capacity: number) {
    this.capacity = capacity;
  }

  async put(item: T): Promise<void> {
    while (this.items.length === this.capacity) await this.change();
    this.items.push(item);
    this.peak = Math.max(this.peak, this.items.length);
    this.wakeAll();
  }

  async take(): Promise<T> {
    while (this.items.length === 0) await this.change(); // uyanınca yeniden bak
    const item = this.items.shift()!;
    this.wakeAll();
    return item;
  }

  private change(): Promise<void> {
    return new Promise((resolve) => this.waiting.push(resolve));
  }

  private wakeAll(): void {
    for (const wake of this.waiting.splice(0)) wake();
  }
}

// --- deneme ---
const times = <T>(n: number, make: (i: number) => T) => Array.from({ length: n }, (_, i) => make(i));

async function main(): Promise<void> {
  // 8 kişi aynı 20 koltuğu almaya çalışıyor: her koltuk bir kez satılmalı
  const seats = new Seats();
  const tries = times(8, (p) => times(20, (seat) => seats.book(seat, `kişi ${p}`))).flat();
  assert.equal((await Promise.all(tries)).filter(Boolean).length, 20);

  // 3 producer 1'den 1000'e kadar koyuyor, 2 consumer alıyor
  const queue = new BoundedQueue<number>(5);
  let total = 0;
  const producers = times(3, async () => {
    for (let i = 1; i <= 1000; i++) await queue.put(i);
  });
  const consumers = times(2, async () => {
    for (let i = 0; i < 1500; i++) {
      const item = await queue.take(); // önce al, sonra topla: araya await girmesin
      total += item;
    }
  });
  await Promise.all([...producers, ...consumers]);
  assert.equal(total, 3 * 500_500);
  assert.ok(queue.peak <= 5);
  console.log("tamam");
}
main();
