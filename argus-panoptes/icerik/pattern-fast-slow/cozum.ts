import assert from "node:assert/strict";

class ListNode {
  val: number;
  next: ListNode | null = null;
  constructor(val: number) {
    this.val = val;
  }
}

// Cycle'ın başladığı node; cycle yoksa null. O(n) süre, O(1) alan
function cycleStart(head: ListNode | null): ListNode | null {
  let slow = head;
  let fast = head;
  while (fast?.next) {
    slow = slow!.next;
    fast = fast.next.next;
    if (slow === fast) { // cycle var; girişini bul
      let p = head;
      while (p !== slow) {
        p = p!.next;
        slow = slow!.next;
      }
      return p;
    }
  }
  return null; // hızlı olan sona vardı
}

// Ortadaki node; çift uzunlukta ikinci orta.
function middle(head: ListNode | null): ListNode | null {
  let slow = head;
  let fast = head;
  while (fast?.next) {
    slow = slow!.next;
    fast = fast.next.next;
  }
  return slow;
}

// Rakam kareleri toplamı 1'e ulaşıyor mu? Liste yok, ama yol var.
function isHappy(n: number): boolean {
  const step = (x: number): number => [...String(x)].reduce((s, d) => s + Number(d) ** 2, 0);
  let slow = n;
  let fast = n;
  do {
    slow = step(slow);
    fast = step(step(fast));
  } while (slow !== fast);
  return slow === 1; // 1 kendine döner, o da bir cycle'dır
}

// 1..n arası değerli n + 1 eleman: tekrar eden değer, i -> a[i] yolunun cycle girişi.
function findDuplicate(a: number[]): number {
  let slow = a[0];
  let fast = a[a[0]];
  while (slow !== fast) {
    slow = a[slow];
    fast = a[a[fast]];
  }
  for (slow = 0; slow !== fast; ) {
    slow = a[slow];
    fast = a[fast];
  }
  return slow;
}

// --- deneme ---
const build = (n: number): ListNode[] => {
  const nodes = Array.from({ length: n }, (_, i) => new ListNode(i + 1));
  nodes.forEach((x, i) => (x.next = nodes[i + 1] ?? null));
  return nodes;
};
const ring = build(5);
ring[4].next = ring[2]; // 5 -> 3
assert.equal(cycleStart(ring[0])?.val, 3);
assert.equal(cycleStart(build(5)[0]), null);
assert.equal(cycleStart(null), null);
const self = new ListNode(1);
self.next = self;
assert.equal(cycleStart(self), self);

assert.equal(middle(build(5)[0])?.val, 3);
assert.equal(middle(build(4)[0])?.val, 3);
assert.equal(middle(null), null);

assert.equal(isHappy(19), true);
assert.equal(isHappy(2), false);
assert.equal(findDuplicate([1, 3, 4, 2, 2]), 2);
assert.equal(findDuplicate([3, 1, 3, 4, 2]), 3);
console.log("tamam");
