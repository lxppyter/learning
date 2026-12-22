# Quick sort

Bir eleman (pivot) seç; küçükleri soluna, büyükleri sağına topla; iki tarafı ayrı ayrı aynı yöntemle sırala. Ortalamada O(n log n) ve pratikte çok hızlı, kötü pivot seçiminde ise O(n²).

## Senaryo

Kerem sınavdan çıkan 300 kâğıdı nota göre dizecek. Rastgele bir kâğıt çekiyor: 62. Geri kalanları iki yığına ayırıyor: 62'den düşükler sola, yüksekler sağa.

62 artık **tam yerinde**. Solundakiler kendi arasında, sağındakiler kendi arasında sıralanacak; iki yığın bir daha hiç karışmayacak. Kerem her yığına aynı şeyi yapıyor, tek kâğıtlık yığınlar kalana kadar.

[Merge sort](/topics/algo-merge-sort/)'ta bölmek bedava, birleştirmek işti. Burada tam tersi: iş bölerken yapılır, birleştirmek için yapılacak bir şey kalmaz.

## Partition: pivotun etrafında ayırmak

Array `[7, 2, 9, 4, 5]`, pivot son eleman: 5. `i` küçüklerin biteceği yeri gösterir.

| j | a[j] | a[j] < 5? | İşlem | Array |
|---|---|---|---|---|
| 0 | 7 | hayır | | [7, 2, 9, 4, 5] |
| 1 | 2 | evet | a[0] ↔ a[1], i = 1 | [2, 7, 9, 4, 5] |
| 2 | 9 | hayır | | [2, 7, 9, 4, 5] |
| 3 | 4 | evet | a[1] ↔ a[3], i = 2 | [2, 4, 9, 7, 5] |
| son | 5 | | pivot ↔ a[2] | [2, 4, **5**, 7, 9] |

Tek geçiş, O(n), ek bellek yok. 5 son yerinde.

## Pivot her şeyi belirler

| Pivot | Bölünme | Derinlik | Toplam |
|---|---|---|---|
| Ortaya yakın | yarı yarıya | log n | O(n log n) |
| Her seferinde en küçük ya da en büyük | 0 ve n − 1 | n | O(n²) |

Pivot olarak hep ilk ya da son elemanı almak masum görünür. Oysa **zaten sıralı** bir array geldiğinde pivot her seferinde en büyük olur ve algoritma en kötü hâline düşer. Gerçek hayatta sıralı veri çok yaygındır.

Çözüm: pivotu **rastgele** seç. En kötü durum hâlâ mümkündür ama artık girdiye değil şansa bağlıdır ve ihtimali yok denecek kadar azdır.

## Çok sayıda eşit eleman

Bütün elemanlar aynıysa yukarıdaki partition hepsini aynı tarafa atar: yine O(n²). Çözüm array'i **üçe** ayırmaktır: pivottan küçükler, pivota **eşitler**, büyükler. Eşitler yerindedir, bir daha bakılmaz. Bu derste kodladığımız sürüm budur.

```
[ küçükler | eşitler | bakılmadı | büyükler ]
            lt        i           gt
```

## Quickselect: hepsini sıralamadan k'ıncıyı bulmak

Yalnızca median (ortanca) ya da k'ıncı en küçük eleman gerekiyorsa iki tarafı da sıralamaya gerek yok. Partition'dan sonra k hangi taraftaysa **yalnızca oraya** git. İş her adımda yaklaşık yarıya iner: n + n/2 + n/4 + … ≈ 2n, yani ortalama **O(n)**. Ayrıntısı [quickselect](/topics/algo-quickselect/) konusunda.

## Merge sort mu, quick sort mu?

| | Quick sort | Merge sort |
|---|---|---|
| En kötü süre | O(n²) | O(n log n) |
| Ek bellek | O(log n) call stack'i | O(n) |
| Stable mı? | hayır | evet |
| Bellekteki sayılarda | genellikle daha hızlı | biraz yavaş |

Gerçek kütüphaneler ikisinin iyi yanını alır: Go'nun `slices.Sort`'u quick sort ile başlar, kötüye gittiğini anlarsa [heap sort](/topics/algo-heap-sort/)'a geçer. Böylece en kötü durum da O(n log n) olur.

## Nerede kullanılır

- Dillerin kararsız hazır sıralamaları (Go'da ve Rust'ta `sort_unstable` ailesi).
- Quickselect ile median, percentile dilim ve "en büyük k" soruları.
- Belleğin kısıtlı olduğu yerde sıralama.

## Artıları

- Pratikte çok hızlı: array'i sırayla tarar, cache dostudur.
- Yerinde çalışır; yalnızca call stack'i için yer ister.
- Aynı fikir quickselect ile O(n)'de seçim yapar.

## Eksileri

- En kötü durumda O(n²).
- Stable değildir.
- Doğru pivot ve eşit eleman yönetimi dikkat ister.

## Tuzaklar

- Pivotu hep ilk ya da son eleman seçmek. Sıralı girdide O(n²) ve derin recursion; büyük array'de stack overflow.
- Eşit elemanları düşünmemek. Yalnızca birkaç farklı değer içeren bir milyon kayıt, iki parçalı sürümü felce uğratır.
- Üçlü ayırmada büyükle yer değiştirdikten sonra `i`'yi ilerletmek. Sağdan gelen elemana daha bakılmamıştır; `i` yerinde kalmalı.
- İki tarafa da recursive inmek. Küçük tarafa in, büyüğüne döngüyle devam et; çağrı derinliği en kötüde bile log n'de kalır.

## Kendini sına

### [1, 2, 3, 4, 5] için pivot hep son eleman seçilirse kaç karşılaştırma yapılır?

4 + 3 + 2 + 1 = **10**. Her adımda yalnızca pivot yerine oturur, kalan bir küçülür: n(n − 1)/2.

### Partition'dan sonra pivot index 6'da. Array'in 4. en küçük elemanını arıyorsun. Ne yaparsın?

4. en küçük elemanın index'i 3'tür. 3 < 6 olduğu için yalnızca **sol** tarafta devam ederim, sağ tarafa hiç bakmam.

### Neden kütüphaneler küçük parçalarda insertion sort'a geçer?

Yaklaşık 10–20 elemanlık parçalarda recursion ve pivot seçiminin sabit maliyeti, asıl işten büyük olur. Insertion sort O(n²)'dir ama n çok küçükken sabiti düşük olduğu için kazanır.
