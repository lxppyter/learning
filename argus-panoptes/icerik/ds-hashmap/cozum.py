class HashTable:
    """Separate chaining ile hash table. Anahtarlar metin."""

    def __init__(self, capacity=4):
        self._buckets = [[] for _ in range(capacity)]
        self.size = 0

    @staticmethod
    def _hash(key):
        # FNV-1a: basit ve iyi dağıtan bir metin hash'i (32 bit).
        h = 0x811C9DC5
        for byte in key.encode("utf-8"):
            h ^= byte
            h = (h * 0x01000193) & 0xFFFFFFFF
        return h

    def _bucket_of(self, key):
        return self._buckets[self._hash(key) % len(self._buckets)]

    @property
    def capacity(self):
        return len(self._buckets)

    # Ortalama O(1)
    def set(self, key, value):
        bucket = self._bucket_of(key)
        for entry in bucket:
            if entry[0] == key:
                entry[1] = value  # anahtar varsa değeri güncelle
                return
        bucket.append([key, value])
        self.size += 1
        if self.size / len(self._buckets) > 0.75:
            self._rehash()

    # Ortalama O(1)
    def get(self, key):
        for k, v in self._bucket_of(key):
            if k == key:
                return v
        return None

    # Ortalama O(1)
    def delete(self, key):
        bucket = self._bucket_of(key)
        for i, (k, _) in enumerate(bucket):
            if k == key:
                bucket.pop(i)
                self.size -= 1
                return True
        return False

    # İki katına büyü ve her anahtarı yeni yuva sayısına göre yeniden yerleştir.
    def _rehash(self):
        old = self._buckets
        self._buckets = [[] for _ in range(len(old) * 2)]
        for bucket in old:
            for k, v in bucket:
                self._bucket_of(k).append([k, v])


def two_sum(nums, target):
    """Hash table (dict) ile Two Sum: O(n)."""
    seen = {}  # değer → index
    for i, x in enumerate(nums):
        if target - x in seen:
            return [seen[target - x], i]
        seen[x] = i
    return None


if __name__ == "__main__":
    t = HashTable()
    t.set("elma", 3)
    t.set("armut", 5)
    t.set("kiraz", 8)
    t.set("elma", 4)  # güncelleme, yeni eleman değil
    assert t.size == 3
    assert t.get("elma") == 4
    assert t.get("muz") is None
    assert t.capacity == 4  # 3/4 = 0,75: eşik aşılmadı
    t.set("üzüm", 2)
    assert t.capacity == 8  # 4/4 > 0,75: iki katına büyüdü
    assert t.delete("armut")
    assert t.get("armut") is None
    for i in range(1000):
        t.set(f"k{i}", i)
    assert all(t.get(f"k{i}") == i for i in range(1000))
    assert t.size == 1003

    assert two_sum([2, 7, 11, 15], 9) == [0, 1]
    assert two_sum([3, 2, 4], 6) == [1, 2]
    assert two_sum([1, 2], 7) is None
    print("tamam")
