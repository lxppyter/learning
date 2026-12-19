# Skip list

Üst üste binmiş ekspres hatları olan sıralı [linked list](/topics/ds-linked-list/). Üst katlarda uzun atlamalar yapılır, yaklaşınca alt kata inilir. Dengeyi karmaşık kurallar yerine yazı tura ile sağlar: arama, ekleme ve silme ortalamada O(log n)'dir.

## Senaryo

Derya bir oyunun canlı sıralama tablosunu yazıyor. 1 milyon oyuncu puana göre sıralı tutulmalı, puanlar sürekli değişiyor ve "şu puandan sonraki oyuncular" sorusu sık soruluyor.

Sıralı linked list'te araya eklemek kolay, ama yeri bulmak için baştan yürümek gerekiyor. [AVL tree](/topics/ds-avl-tree/) işi çözer, ama ekipte rotation kodunun bakımını üstlenmek isteyen yok.

Derya'nın aklına metro geliyor. Normal hat her durakta durur. Ekspres hat yalnızca büyük duraklarda. Uzağa giderken eksprese binersin, yaklaşınca normal hatta geçersin. Aynı şey bir listeye de yapılabilir.

## Katlar

```
kat 2:  H ──────────────→ 17 ──────────────────→ null
kat 1:  H ──→ 6 ────────→ 17 ────→ 25 ─────────→ null
kat 0:  H → 3 → 6 → 9 → 12 → 17 → 19 → 25 → 26 → null
```

Kat 0'da **bütün** elemanlar sıralı durur. Her üst kat, bir alttakinin seyreltilmiş hâlidir. Bir eleman kat 2'deyse kat 1 ve kat 0'da da vardır.

## Arama: 19'u bulmak

En üst kattan başla. Sağdaki değer aradığından küçükse sağa git, değilse bir kat in.

| Kat | Konum | Sağdaki | Karar |
|---|---|---|---|
| 2 | H | 17 | 17 < 19, sağa git |
| 2 | 17 | null | aşağı in |
| 1 | 17 | 25 | 25 ≥ 19, aşağı in |
| 0 | 17 | 19 | 19 bulundu |

Düz listede 6 adım sürerdi. Eleman sayısı büyüdükçe fark da büyür.

## Kaç kata çıkacağına yazı tura karar verir

Yeni eleman her zaman kat 0'a girer. Sonra yazı tura atılır: tura gelirse bir üst kata da eklenir ve tekrar atılır. Yazı gelince durulur.

- Elemanların yaklaşık yarısı kat 1'de,
- çeyreği kat 2'de,
- sekizde biri kat 3'te olur.

Beklenen kat sayısı log₂ n'dir ve her katta ortalama birkaç adım atılır. Toplam: ortalama **O(log n)**.

Hiçbir eleman dengelenmez, hiçbir rotation yapılmaz. Denge, çok sayıda yazı turanın ortalamasından kendiliğinden çıkar. Girdinin sıralı gelmesi de bir şeyi bozmaz; kat sayısı girdiye değil, atılan paraya bağlıdır.

## Ekleme ve silme

Arama sırasında her katta **en son durulan node** bir `update` listesinde saklanır. Yeni node ya da silinecek node'un etrafındaki pointer'lar tam olarak bu node'larınkilerdir.

- **Ekleme:** yeni node çıktığı her katta `update[kat]` ile onun sağındakinin arasına girer.
- **Silme:** node'un bulunduğu her katta `update[kat].next`, node'un sağındakini gösterir.

## Nerede kullanılır

- Redis'in sorted set (`ZSET`) yapısı: puana göre sıralama ve aralık sorguları.
- LSM-Tree tabanlı veritabanlarının bellekteki tablosu (LevelDB, RocksDB memtable).
- Eş zamanlı sıralı dictionary'ler: Java'nın `ConcurrentSkipListMap`'i. Değişiklik birkaç yerel pointer'la sınırlı kaldığı için kilitsiz yazmak tree'lere göre daha kolaydır.

## Artıları

- Balanced tree'lerle aynı ortalama hız, çok daha basit kod.
- Kat 0 sıralı bir liste olduğu için range query doğal: başlangıcı bul, sağa yürü.
- Eş zamanlı erişime uygun.

## Eksileri

- Garanti ortalamadır; çok kötü şansla O(n) olabilir.
- Eleman başına ortalama iki pointer tutulur (1 + 1/2 + 1/4 + …).
- Node'lar dağınık olduğu için cache dostu değildir.

## Tuzaklar

- En fazla kat sayısını sınırlamamak. Şanslı bir eleman 60 kata çıkabilir; genellikle 16 ya da 32 ile sınırlanır.
- Silmeden sonra en üstteki boş katları indirmemek. Yanlış sonuç üretmez, ama her arama boş katlardan başlar.
- `update` listesini yalnızca mevcut katlar için doldurmak. Yeni node mevcut en üst kattan yukarı çıkarsa o katların "önceki"si baş node'dur.
- "Rastgele" ile "yavaş olabilir"i karıştırmak. 1 milyon elemanda beklenenden belirgin şekilde yavaş olma ihtimali yok denecek kadar azdır.

## Kendini sına

### 1.024 elemanlı bir skip list'te kat 3'te yaklaşık kaç eleman beklersin?

Her katta yarıya iner: 1.024 → 512 → 256 → **128**. Beklenen kat sayısı da log₂ 1.024 = 10 civarındadır.

### Sıralı girdi BST'yi bozarken skip list'i neden bozmaz?

BST'nin şekli elemanların geliş sırasından çıkar. Skip list'te bir elemanın kaç katta yer alacağını geliş sırası değil yazı tura belirler. Aynı elemanlar hangi sırayla gelirse gelsin katların beklenen dağılımı aynıdır.

### "Puanı 1.500 ile 1.600 arasındaki oyuncular" sorusunu nasıl cevaplarsın?

1.500'ü arayarak kat 0'daki ilk uygun node'u bulurum: ortalama O(log n). Sonra kat 0'da 1.600'ü geçene kadar sağa yürürüm: sonuçtaki k oyuncu için O(k). Toplam O(log n + k).
