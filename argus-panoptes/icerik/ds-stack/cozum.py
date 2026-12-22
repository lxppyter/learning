class Stack:
    """list'in sonunu üst kabul eden stack."""

    def __init__(self):
        self._items = []

    def push(self, x):
        self._items.append(x)

    def pop(self):
        return self._items.pop() if self._items else None

    def peek(self):
        return self._items[-1] if self._items else None

    def __len__(self):
        return len(self._items)

    def is_empty(self):
        return not self._items


PAIRS = {")": "(", "]": "[", "}": "{"}


def is_balanced(text):
    """Her kapanan parantez en son açılanla eşleşmeli. O(n) zaman, O(n) alan."""
    stack = Stack()
    for ch in text:
        if ch in "([{":
            stack.push(ch)
        elif ch in PAIRS:
            if stack.is_empty() or stack.pop() != PAIRS[ch]:
                return False
    return stack.is_empty()  # açık kalan parantez olmamalı


if __name__ == "__main__":
    s = Stack()
    s.push(1)
    s.push(2)
    assert s.pop() == 2
    s.push(3)
    s.push(4)
    assert s.pop() == 4
    assert s.pop() == 3
    assert s.peek() == 1 and len(s) == 1

    assert is_balanced("{[()]}")
    assert is_balanced("if (a[i] > 0) { f(x); }")
    assert not is_balanced("([)]")
    assert not is_balanced("((")
    assert not is_balanced(")(")
    assert is_balanced("")
    print("tamam")
