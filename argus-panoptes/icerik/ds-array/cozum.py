# Kapasitesi dolunca iki katına büyüyen array.
# Python'un list'i bunu zaten yapar; burada içini görmek için yazıyoruz.


class DynamicArray:
    def __init__(self, capacity=2):
        self._data = [None] * capacity
        self._size = 0

    def __len__(self):
        return self._size

    @property
    def capacity(self):
        return len(self._data)

    def get(self, i):
        if not 0 <= i < self._size:
            raise IndexError(f"index {i} sınır dışında")
        return self._data[i]

    def set(self, i, value):
        if not 0 <= i < self._size:
            raise IndexError(f"index {i} sınır dışında")
        self._data[i] = value

    # Ortalama O(1): çoğu zaman boş yuvaya yazar, ara sıra taşınır.
    def push(self, value):
        if self._size == len(self._data):
            self._grow()
        self._data[self._size] = value
        self._size += 1

    # O(1): sondan siler, hiçbir şey kaydırmaz.
    def pop(self):
        if self._size == 0:
            return None
        self._size -= 1
        value = self._data[self._size]
        self._data[self._size] = None
        return value

    # O(n): i'den sonraki her eleman bir sağa kayar.
    def insert(self, i, value):
        if not 0 <= i <= self._size:
            raise IndexError(f"index {i} sınır dışında")
        if self._size == len(self._data):
            self._grow()
        for j in range(self._size, i, -1):
            self._data[j] = self._data[j - 1]
        self._data[i] = value
        self._size += 1

    # O(n): i'den sonraki her eleman bir sola kayar.
    def remove_at(self, i):
        value = self.get(i)
        for j in range(i, self._size - 1):
            self._data[j] = self._data[j + 1]
        self._size -= 1
        self._data[self._size] = None
        return value

    def _grow(self):
        bigger = [None] * max(1, len(self._data) * 2)
        for i in range(self._size):
            bigger[i] = self._data[i]
        self._data = bigger

    def to_list(self):
        return self._data[: self._size]


if __name__ == "__main__":
    a = DynamicArray(2)
    a.push("A")
    a.push("B")
    assert a.capacity == 2
    a.push("C")  # dolu: 4'e büyür
    assert a.capacity == 4
    assert a.to_list() == ["A", "B", "C"]

    a.insert(0, "Z")
    assert a.to_list() == ["Z", "A", "B", "C"]
    assert a.remove_at(1) == "A"
    assert a.pop() == "C"
    assert a.to_list() == ["Z", "B"]
    try:
        a.get(5)
        raise AssertionError("IndexError bekleniyordu")
    except IndexError:
        pass

    big = DynamicArray(1)
    for i in range(17):
        big.push(i)
    assert big.capacity == 32
    assert big.get(16) == 16
    print("tamam")
