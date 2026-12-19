// Kapasitesi dolunca iki katına büyüyen array.
// ArrayList bunu zaten yapar; burada içini görmek için yazıyoruz.
class DynamicArray<T> {
  private Object[] data; // Java'da T[] doğrudan oluşturulamaz
  private int size = 0;

  DynamicArray(int capacity) {
    data = new Object[capacity];
  }

  int size() {
    return size;
  }

  int capacity() {
    return data.length;
  }

  @SuppressWarnings("unchecked")
  T get(int i) {
    Objects.checkIndex(i, size);
    return (T) data[i];
  }

  void set(int i, T value) {
    Objects.checkIndex(i, size);
    data[i] = value;
  }

  // Ortalama O(1): çoğu zaman boş yuvaya yazar, ara sıra taşınır.
  void push(T value) {
    if (size == data.length) grow();
    data[size++] = value;
  }

  // O(1): sondan siler, hiçbir şey kaydırmaz.
  T pop() {
    return size == 0 ? null : removeAt(size - 1);
  }

  // O(n): i'den sonraki her eleman bir sağa kayar.
  void insert(int i, T value) {
    Objects.checkIndex(i, size + 1); // sona eklemek de geçerli
    if (size == data.length) grow();
    for (int j = size; j > i; j--) data[j] = data[j - 1];
    data[i] = value;
    size++;
  }

  // O(n): i'den sonraki her eleman bir sola kayar.
  T removeAt(int i) {
    T value = get(i);
    for (int j = i; j < size - 1; j++) data[j] = data[j + 1];
    data[--size] = null; // referansı bırak ki garbage collector toplasın
    return value;
  }

  private void grow() {
    var bigger = new Object[Math.max(1, data.length * 2)];
    for (int i = 0; i < size; i++) bigger[i] = data[i];
    data = bigger;
  }

  @Override
  public String toString() {
    return Arrays.toString(Arrays.copyOf(data, size));
  }
}

// --- deneme ---
void check(boolean ok) {
  if (!ok) throw new AssertionError();
}

void main() {
  var a = new DynamicArray<String>(2);
  a.push("A");
  a.push("B");
  check(a.capacity() == 2);
  a.push("C"); // dolu: 4'e büyür
  check(a.capacity() == 4);
  check(a.toString().equals("[A, B, C]"));

  a.insert(0, "Z");
  check(a.toString().equals("[Z, A, B, C]"));
  check(a.removeAt(1).equals("A"));
  check(a.pop().equals("C"));
  check(a.toString().equals("[Z, B]"));
  try {
    a.get(5);
    check(false); // hata vermeliydi
  } catch (IndexOutOfBoundsException expected) {
  }

  var big = new DynamicArray<Integer>(1);
  for (int i = 0; i < 17; i++) big.push(i);
  check(big.capacity() == 32);
  check(big.get(16) == 16);
  IO.println("tamam");
}
