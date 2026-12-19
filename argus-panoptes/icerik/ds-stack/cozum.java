// Listenin sonunu üst kabul eden stack.
static class Stack<T> {
  private final List<T> items = new ArrayList<>();

  void push(T x) {
    items.add(x);
  }

  // Boşken null döndürür.
  T pop() {
    return items.isEmpty() ? null : items.removeLast();
  }

  T peek() {
    return items.isEmpty() ? null : items.getLast();
  }

  int size() {
    return items.size();
  }

  boolean isEmpty() {
    return items.isEmpty();
  }
}

static final Map<Character, Character> PAIRS = Map.of(')', '(', ']', '[', '}', '{');

// Her kapanan parantez en son açılanla eşleşmeli. O(n) zaman, O(n) alan.
boolean isBalanced(String text) {
  var stack = new Stack<Character>();
  for (char ch : text.toCharArray()) {
    if (PAIRS.containsValue(ch)) {
      stack.push(ch);
    } else if (PAIRS.containsKey(ch)) {
      if (!PAIRS.get(ch).equals(stack.pop())) return false; // boş stack null verir
    }
  }
  return stack.isEmpty(); // açık kalan parantez olmamalı
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  var s = new Stack<Integer>();
  s.push(1);
  s.push(2);
  check(s.pop() == 2);
  s.push(3);
  s.push(4);
  check(s.pop() == 4);
  check(s.pop() == 3);
  check(s.peek() == 1);
  check(s.size() == 1);

  check(isBalanced("{[()]}"));
  check(isBalanced("if (a[i] > 0) { f(x); }"));
  check(!isBalanced("([)]"));
  check(!isBalanced("(("));
  check(!isBalanced(")("));
  check(isBalanced(""));
  IO.println("tamam");
}
