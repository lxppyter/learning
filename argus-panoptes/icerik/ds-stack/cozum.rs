// Vec'in sonunu üst kabul eden stack.
struct Stack<T> {
    items: Vec<T>,
}

impl<T> Stack<T> {
    fn new() -> Self {
        Stack { items: Vec::new() }
    }

    fn push(&mut self, x: T) {
        self.items.push(x);
    }

    fn pop(&mut self) -> Option<T> {
        self.items.pop()
    }

    fn peek(&self) -> Option<&T> {
        self.items.last()
    }

    fn len(&self) -> usize {
        self.items.len()
    }

    fn is_empty(&self) -> bool {
        self.items.is_empty()
    }
}

// Her kapanan parantez en son açılanla eşleşmeli. O(n) zaman, O(n) alan.
fn is_balanced(text: &str) -> bool {
    let mut stack = Stack::new();
    for ch in text.chars() {
        match ch {
            '(' | '[' | '{' => stack.push(ch),
            ')' | ']' | '}' => {
                let want = match ch {
                    ')' => '(',
                    ']' => '[',
                    _ => '{',
                };
                if stack.pop() != Some(want) {
                    return false; // boşsa None, yanlış türse başka karakter
                }
            }
            _ => {}
        }
    }
    stack.is_empty() // açık kalan parantez olmamalı
}

// --- deneme ---
fn main() {
    let mut s = Stack::new();
    s.push(1);
    s.push(2);
    assert_eq!(s.pop(), Some(2));
    s.push(3);
    s.push(4);
    assert_eq!(s.pop(), Some(4));
    assert_eq!(s.pop(), Some(3));
    assert_eq!(s.peek(), Some(&1));
    assert_eq!(s.len(), 1);

    assert!(is_balanced("{[()]}"));
    assert!(is_balanced("if (a[i] > 0) { f(x); }"));
    assert!(!is_balanced("([)]"));
    assert!(!is_balanced("(("));
    assert!(!is_balanced(")("));
    assert!(is_balanced(""));
    println!("tamam");
}
