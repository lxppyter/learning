# Merge sort

Array'i ikiye böl, yarıları ayrı ayrı sırala, iki sıralı yarıyı tek geçişte birleştir. Girdi ne olursa olsun O(n log n) sürer ve eşit elemanların sırasını korur.

## Senaryo

Zehra iki şubenin müşteri listesini tek listede toplamak istiyor. İki liste de kendi içinde alfabetik. Hepsini döküp baştan sıralamayı düşünüyor, sonra fark ediyor: en baştaki isim ya birinci listenin ya ikinci listenin **ilk** ismi. Başka ihtimal yok.

İki listenin başına bakıyor, küçük olanı alıp yeni listeye yazıyor, o listede bir ilerliyor. Her isme bir kez dokunarak bitiriyor.

Sonra aklına bir soru takılıyor: "Sıralı iki yarım bu kadar kolay birleşiyorsa, sırasız bir listeyi de yarılara bölerek sıralayamaz mıyım?"

## Böl, sırala, birleştir

Tek elemanlı bir array zaten sıralıdır. Bölmeye oraya kadar devam eder, sonra ikişer ikişer birleştirerek yukarı çıkarız. Bu yaklaşıma [divide and conquer](/topics/pattern-divide-conquer/) (böl ve fethet) denir.

```
        [38, 27, 43, 3]
        /             \
    [38, 27]        [43, 3]        böl
    /     \         /     \
  [38]   [27]     [43]   [3]       tek eleman: sıralı
    \     /         \     /
    [27, 38]        [3, 43]        birleştir
        \             /
        [3, 27, 38, 43]            birleştir
```

## Birleştirme adım adım

[27, 38] ile [3, 43]:

| Adım | Sol baş | Sağ baş | Alınan | Sonuç |
|---|---|---|---|---|
| 1 | 27 | 3 | 3 | [3] |
| 2 | 27 | 43 | 27 | [3, 27] |
| 3 | 38 | 43 | 38 | [3, 27, 38] |
| 4 | bitti | 43 | 43 | [3, 27, 38, 43] |

Bir taraf bittiğinde diğer tarafın kalanı olduğu gibi eklenir; zaten sıralıdır.

## Neden O(n log n)?

- Array'i ikiye bölmeyi en fazla **log₂ n** kez yapabilirsin. Bu, kat sayısıdır.
- Her katta bütün elemanlar bir kez birleştirilir: **n** iş.

1.000.000 eleman için 20 kat × 1.000.000 = 20 milyon adım. [Bubble sort](/topics/algo-bubble-sort/) aynı array'de yaklaşık 500 milyar karşılaştırma yapar.

Array'in sıralı, ters ya da karışık olması kat sayısını değiştirmez. En iyi ve en kötü durum aynıdır.

## Stability tek bir eşittir işaretinde

Birleştirirken iki baş eşitse **soldakini** al. Soldaki eleman orijinal array'de önce geliyordu; böylece eşitlerin sırası korunur. `<=` yerine `<` yazarsan sıralama yine doğru olur, ama stability kaybolur.

## Nerede kullanılır

- Dillerin hazır sıralamaları: Python'un ve Java'nın nesne sıralaması (Timsort ailesi) ile Rust'ın stable `sort`'u birleştirme fikrine dayanır.
- Belleğe sığmayan veriyi sıralamak (external sort): parçaları sırala, diske yaz, sonra birleştir.
- [Linked list](/topics/ds-linked-list/) sıralamak: rastgele erişim gerektirmez.
- Ters çift (inversion) saymak: birleştirme sırasında bedavaya gelir.

## Artıları

- En kötü durumda da O(n log n).
- Stable'dır.
- Veriyi baştan sona sırayla okur; disk ve ağ üzerinden çalışmaya uygundur.

## Eksileri

- Array'de O(n) ek bellek ister.
- Küçük dizilerde insertion sort'tan yavaştır; bu yüzden gerçek kütüphaneler ikisini birlikte kullanır.
- Bellekteki sayılarda genellikle [quick sort](/topics/algo-quick-sort/)'tan biraz yavaştır.

## Tuzaklar

- Birleştirmede `<` kullanıp stability'yi bozmak. Sonuç sıralı göründüğü için testlerde fark edilmez.
- Her recursive çağrıda yeni diziler kopyalamak. Doğru çalışır ama çok bellek ayırır; tek bir yardımcı array yeterlidir.
- Bir taraf bitince diğerinin kalanını eklemeyi unutmak. Sonuç eksik elemanlı çıkar.

## Kendini sına

### Merge sort zaten sıralı bir array'de daha hızlı çalışır mı?

Bu dersteki sürüm çalışmaz: kat sayısı ve kat başına iş aynıdır. Küçük bir ekle hızlandırılabilir: soldaki yarının son elemanı sağdakinin ilkinden küçük ya da eşitse birleştirmeyi atla. O zaman sıralı array O(n)'de biter.

### Ters çift sayısı birleştirme sırasında nasıl bulunur?

Sağdaki baş soldaki baştan küçükse, sağdaki eleman soldaki **kalan bütün elemanlardan** küçüktür, çünkü sol sıralıdır. Sayaca soldaki kalan eleman sayısı eklenir. Toplam O(n log n).

### 100 GB veriyi 8 GB bellekli bir makinede nasıl sıralarsın?

Örneğin 5 GB'lık 20 parçayı tek tek belleğe alıp sıralar ve diske yazarım. Sonra 20 dosyanın başlarını bir [heap](/topics/ds-heap/)'e koyup sürekli en küçüğü alarak tek dosyada birleştiririm. Bellekte aynı anda yalnızca her dosyadan küçük bir bölüm durur.
