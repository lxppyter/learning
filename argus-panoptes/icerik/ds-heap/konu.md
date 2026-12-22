# Heap

En küçük (ya da en büyük) elemanı her an tepede tutan tree. Tepeye bakmak O(1), eleman eklemek ve tepeyi çıkarmak O(log n)'dir. Tree olmasına rağmen düz bir array'de saklanır.

## Senaryo

Melis bir hastanenin acil servis yazılımında çalışıyor. Hastalar geliş sırasına göre değil, **aciliyet puanına** göre muayene ediliyor. Gün boyunca sürekli yeni hasta geliyor ve doktor her boşaldığında "en acil hasta kim?" sorusu soruluyor.

Listeyi her seferinde sıralamak, her yeni hastada O(n log n) iş demek. Sıralı bir listeye araya eklemek O(n). Her seferinde bütün listeyi tarayıp en aciliyi bulmak da O(n).

Melis'in aslında bütün listeyi sıralı tutmasına gerek yok. Tek ihtiyacı **en acil hastayı** hızlıca bilmek. Heap tam olarak bu tembelliği yapar: yalnızca tepedekinin doğru olmasını garanti eder.

## Heap kuralı

Min-heap'te her node, child'larından **küçük ya da eşittir**. Sonuç olarak en küçük eleman her zaman root'tadır. (Max-heap'te tersi: her node child'larından büyük.)

```
          1
        /   \
       3     2
      / \   /
     7   4 5
```

Dikkat: heap, [binary search tree](/topics/ds-tree/) değildir. 3 ile 2 arasında bir sıra kuralı yok; yalnızca parent ile child arasında var. Bu gevşeklik heap'i hızlı yapar.

Heap ayrıca **tam** (complete) bir tree'dir: son seviye hariç bütün seviyeler doludur, son seviye soldan doldurulur. Bu yüzden yüksekliği her zaman yaklaşık log₂ n'dir.

## Array'de saklamak

Tam tree olduğu için node'ları seviye seviye bir array'e yazabiliriz ve boşluk kalmaz:

```
index:  0  1  2  3  4  5
değer: [1, 3, 2, 7, 4, 5]
```

i'inci node'un:

- sol child'ı `2i + 1`
- sağ child'ı `2i + 2`
- parent'ı `(i - 1) / 2` (aşağı yuvarlanır)

İşaretçi yok, node nesnesi yok. Bellekte yan yana, cache dostu bir yapı.

## Ekleme: yukarı kaydır (sift up)

Yeni elemanı array'in sonuna koy. Parent'ından küçük olduğu sürece parent'ıyla yer değiştir.

0 ekleyelim:

| Adım | Array | Açıklama |
|---|---|---|
| Sona koy | [1, 3, 2, 7, 4, 5, **0**] | 0, index 6'da; parent'ı index 2 (2) |
| 0 < 2, yer değiştir | [1, 3, **0**, 7, 4, 5, 2] | parent'ı index 0 (1) |
| 0 < 1, yer değiştir | [**0**, 3, 1, 7, 4, 5, 2] | root'ta, dur |

En fazla yükseklik kadar adım: **O(log n)**.

## Tepeyi çıkarma: aşağı kaydır (sift down)

Root'u al. Array'in **son** elemanını root'a taşı. Sonra o eleman, child'larının küçüğünden büyük olduğu sürece onunla yer değiştirir.

Neden son eleman? Çünkü onu çıkarmak tree'nin "tam" olma özelliğini bozmaz. Ortadan bir eleman çekseydik tree'de delik açılırdı.

## n elemandan heap kurmak O(n)

Elemanları tek tek eklemek O(n log n) sürer. Daha iyisi: array'i olduğu gibi al ve **son leaf olmayan node'dan root'a doğru** her node'u aşağı kaydır (heapify). Node'ların yarısı leaf ve hiç inmez; çeyreği en fazla bir seviye iner; ve böyle devam eder. Toplam iş **O(n)**'dir. Bu, [heap sort](/topics/algo-heap-sort/)'un ilk adımıdır.

## İşlemlerin maliyeti

| İşlem | Maliyet |
|---|---|
| En küçüğe bakma (`peek`) | O(1) |
| Ekleme (`push`) | O(log n) |
| En küçüğü çıkarma (`pop`) | O(log n) |
| n elemandan kurma (`heapify`) | O(n) |
| Rastgele bir değeri arama | O(n) |

## Dillerin heap'leri

- Python: `heapq` modülü, düz bir list üzerinde min-heap işlemleri.
- Go: `container/heap`, kendi tipine `Len`, `Less`, `Swap`, `Push`, `Pop` yazarsın.
- Rust: `std::collections::BinaryHeap` bir **max**-heap'tir; min-heap için değerleri `std::cmp::Reverse` ile sararsın.
- TypeScript: hazır yok; bu dersteki gibi yazılır.

## Nerede kullanılır

- Priority queue (öncelik kuyruğu): görev zamanlayıcılar, acil servis, olay simülasyonları.
- [Dijkstra](/topics/algo-dijkstra/), [Prim](/topics/algo-prim/), [A*](/topics/algo-astar/): sıradaki en yakın node'u seçmek.
- [Top K elements](/topics/pattern-top-k-elements/) ve [two heaps](/topics/pattern-two-heaps/) pattern'ları.
- k tane sıralı listeyi birleştirmek.

## Artıları

- En küçük ya da en büyük elemana O(1) erişim.
- Ekleme ve çıkarma O(log n); tree her zaman dengeli.
- Düz array'de durur: az bellek, iyi cache davranışı.

## Eksileri

- Yalnızca tepe hakkında bilgi verir; rastgele bir değeri bulmak O(n).
- Sıralı listeleme için bütün elemanları tek tek çıkarmak gerekir (O(n log n)).
- Bir elemanın önceliğini sonradan değiştirmek, o elemanın index'ini ayrıca takip etmeyi gerektirir.

## Tuzaklar

- Rust'ın `BinaryHeap`'inin max-heap olduğunu unutmak; en küçüğü beklerken en büyüğü alırsın.
- Python'da `heapq`'ya demet (tuple) koyarken öncelikleri eşit iki elemanın ikinci alanının karşılaştırılamaması (örneğin iki dictionary). Araya artan bir sayaç ekle: `(öncelik, sayaç, nesne)`.
- Heap'in sıralı olduğunu sanmak. Array'i baştan sona yazdırınca sıralı bir liste görmezsin.
- Sift down'da yalnızca sol child'la karşılaştırmak. Her zaman iki child'ın **küçüğüyle** yer değiştirilir.

## Kendini sına

### [5, 3, 8, 1] sırasıyla boş bir min-heap'e eklenirse array son hâlinde nasıl görünür?

5 → [5]. 3 eklenir, 5'ten küçük, yer değiştirir → [3, 5]. 8 eklenir, 3'ten büyük, kalır → [3, 5, 8]. 1 eklenir (index 3, parent'ı index 1: 5), yer değiştirir → [3, 1, 8, 5]; sonra parent'ı index 0: 3, yer değiştirir → **[1, 3, 8, 5]**.

### Bir min-heap'te en büyük eleman nerede olabilir?

Yalnızca leaf'lerde. Bir node'un child'ı varsa child'ı ondan büyük ya da eşittir, yani o node en büyük olamaz. Leaf'ler array'in yaklaşık ikinci yarısıdır; en büyüğü bulmak için oraları taramak gerekir: O(n).

### 1 milyon sayının en büyük 10 tanesini heap ile nasıl bulursun?

10 elemanlık bir **min**-heap tut. Her sayıyı ekle; boyut 10'u geçerse tepeyi (en küçüğü) at. Sonunda heap'te en büyük 10 sayı kalır. Her adım O(log 10), toplam O(n log k). Bütün array'i sıralamak O(n log n) olurdu.
