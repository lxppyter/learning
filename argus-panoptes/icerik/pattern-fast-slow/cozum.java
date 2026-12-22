class Node {
  final int val;
  Node next;

  Node(int val) {
    this.val = val;
  }
}

// Cycle'ın başladığı node; cycle yoksa null. O(n) süre, O(1) alan
Node cycleStart(Node head) {
  Node slow = head;
  Node fast = head;
  while (fast != null && fast.next != null) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow == fast) { // cycle var; girişini bul
      Node p = head;
      while (p != slow) {
        p = p.next;
        slow = slow.next;
      }
      return p;
    }
  }
  return null; // hızlı olan sona vardı
}

// Ortadaki node; çift uzunlukta ikinci orta.
Node middle(Node head) {
  Node slow = head;
  Node fast = head;
  while (fast != null && fast.next != null) {
    slow = slow.next;
    fast = fast.next.next;
  }
  return slow;
}

int squareSum(int x) {
  int sum = 0;
  for (; x > 0; x /= 10) sum += (x % 10) * (x % 10);
  return sum;
}

// Rakam kareleri toplamı 1'e ulaşıyor mu? Liste yok, ama yol var.
boolean isHappy(int n) {
  int slow = n, fast = n;
  do {
    slow = squareSum(slow);
    fast = squareSum(squareSum(fast));
  } while (slow != fast);
  return slow == 1; // 1 kendine döner, o da bir cycle'dır
}

// 1..n arası değerli n + 1 eleman: tekrar eden değer, i -> a[i] yolunun cycle girişi.
int findDuplicate(int... a) {
  int slow = a[0], fast = a[a[0]];
  while (slow != fast) {
    slow = a[slow];
    fast = a[a[fast]];
  }
  for (slow = 0; slow != fast; ) {
    slow = a[slow];
    fast = a[fast];
  }
  return slow;
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

Node[] build(int n) {
  var nodes = new Node[n];
  for (int i = n - 1; i >= 0; i--) {
    nodes[i] = new Node(i + 1);
    if (i + 1 < n) nodes[i].next = nodes[i + 1];
  }
  return nodes;
}

void main() {
  Node[] ring = build(5);
  ring[4].next = ring[2]; // 5 -> 3
  check(cycleStart(ring[0]).val == 3);
  check(cycleStart(build(5)[0]) == null);
  check(cycleStart(null) == null);
  var self = new Node(1);
  self.next = self;
  check(cycleStart(self) == self);

  check(middle(build(5)[0]).val == 3);
  check(middle(build(4)[0]).val == 3);
  check(middle(null) == null);

  check(isHappy(19));
  check(!isHappy(2));
  check(findDuplicate(1, 3, 4, 2, 2) == 2);
  check(findDuplicate(3, 1, 3, 4, 2) == 3);
  IO.println("tamam");
}
