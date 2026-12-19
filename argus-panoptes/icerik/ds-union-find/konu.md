# Union-Find

Elemanları ayrık gruplara bölen ve iki soruyu neredeyse sabit sürede cevaplayan yapı: "bu iki eleman aynı grupta mı?" (find) ve "bu iki grubu birleştir" (union). Disjoint set union (DSU) olarak da bilinir.

## Senaryo

Murat bir telekom şirketinde çalışıyor. Şehirdeki 50.000 baz istasyonu arasına gün boyunca fiber hatlar çekiliyor. Her yeni hattan sonra yönetim iki şey soruyor: "Şu iki istasyon artık birbirine ulaşabiliyor mu?" ve "Şu an kaç ayrı ağ parçası var?"

Her soruda bütün ağı baştan [gezmek](/topics/algo-graph-traversal/) O(V + E) sürüyor ve günde on binlerce soru geliyor. Oysa hatlar hiç sökülmüyor, yalnızca ekleniyor. Parçalar yalnızca **birleşiyor**.

Murat her parçaya bir "temsilci" seçmeye karar veriyor. İki istasyon aynı temsilciye çıkıyorsa aynı parçadalar. İki parça birleşince birinin temsilcisi diğerinin altına giriyor.

## Fikir: her grup bir ağaç

Her eleman bir ebeveyn (parent) işaret eder. Kendini işaret eden eleman, grubunun **kökü**, yani temsilcisidir.

```
parent: [0, 0, 1, 3, 3]

    0        3
    |        |
    1        4
    |
    2
```

- `find(2)`: 2 → 1 → 0. Kök 0.
- `find(4)`: 4 → 3. Kök 3.
- 2 ile 4 farklı köklere çıktığı için farklı gruplarda.
- `union(2, 4)`: köklerden biri diğerinin altına bağlanır: `parent[3] = 0`.

## İki iyileştirme

Bu hâliyle ağaçlar zincire dönüşebilir ve `find` O(n) olur. İki basit hile bunu önler:

**Union by size (boyuta göre birleştirme):** küçük ağacı büyük ağacın köküne bağla. Böylece bir elemanın derinliği, ağacı her büyüdüğünde en az iki katına çıkan bir grupta yalnızca bir artar; derinlik en fazla log n olur.

**Path compression (yol sıkıştırma):** `find` köke giderken yoldaki **her** elemanı doğrudan köke bağla. Bir sonraki sorguda yol tek adımdır.

```
find(2) öncesi:  2 → 1 → 0      sonrası:  2 → 0
                                          1 → 0
```

İkisi birlikte kullanıldığında işlem başına ortalama maliyet **α(n)**'dir: Ackermann fonksiyonunun tersi. Evrendeki atom sayısı kadar eleman için bile α(n) ≤ 4'tür. Pratikte **sabit** demektir.

## Adım adım: 6 istasyon

| İşlem | Sonuç | Grup sayısı |
|---|---|---|
| başlangıç | {0} {1} {2} {3} {4} {5} | 6 |
| union(0, 1) | {0,1} {2} {3} {4} {5} | 5 |
| union(2, 3) | {0,1} {2,3} {4} {5} | 4 |
| union(1, 3) | {0,1,2,3} {4} {5} | 3 |
| connected(0, 2)? | evet | 3 |
| union(0, 3) | zaten aynı grupta, değişiklik yok | 3 |
| connected(4, 5)? | hayır | 3 |

`union(0, 3)` önemli bir sinyal verdi: iki eleman **zaten** bağlıydı. Yönsüz bir graph'ta bu, eklenen kenarın bir **döngü** oluşturduğu anlamına gelir. [Kruskal](/topics/algo-kruskal/) algoritması tam olarak bu kontrolü kullanır.

## Ne yapamaz?

Union-Find bağlantı **kurmayı** bilir, **koparmayı** bilmez. Bir hat sökülürse grupları ayırmanın verimli bir yolu yoktur. Ayrıca iki eleman arasındaki **yolu** vermez; yalnızca yol olup olmadığını söyler.

## Nerede kullanılır

- [Kruskal](/topics/algo-kruskal/) ile minimum spanning tree: döngü oluşturan kenarları atlamak.
- Bağlı bileşen sayısı, "Number of Provinces" ve "Redundant Connection" türü sorular.
- Görüntü işlemede birbirine değen pikselleri gruplamak.
- Hesap birleştirme: aynı e-postayı paylaşan hesapları tek kişide toplamak.

## Artıları

- `find` ve `union` pratikte sabit sürede.
- Çok az kod ve tek bir array ile kurulur.
- Kenarlar tek tek gelirken bağlantılılığı canlı takip eder.

## Eksileri

- Bağlantı koparmayı desteklemez.
- Yolu değil, yalnızca bağlı olup olmadığını söyler.
- Elemanların 0..n−1 gibi sayılara eşlenmesi gerekir; metin anahtarlar için ayrıca bir map tutulur.

## Tuzaklar

- `union`'da elemanların kendisini değil **köklerini** bağlamak gerekir: `parent[find(a)] = find(b)`. `parent[a] = b` yazmak a'nın eski grubunu yarı yolda bırakır.
- Path compression'ı yalnızca ilk adıma uygulamak. Yoldaki her eleman köke bağlanmalıdır.
- `union` iki eleman zaten aynı gruptayken grup sayısını yine de azaltmak. Önce kökleri karşılaştır.
- Çok büyük girdilerde recursive `find`'ın stack'i taşırması. Path compression'dan önce ilk sorgu uzun bir zinciri gezebilir; döngüyle yazmak daha güvenlidir.

## Kendini sına

### Neden küçük ağacı büyüğün altına bağlarız, tersini değil?

Küçük ağacın bütün elemanlarının derinliği bir artar. Bunu küçük ağaca yaşatmak, daha az elemanı etkiler. Ayrıca bir elemanın derinliği her arttığında içinde bulunduğu grup en az iki katına çıkmış olur; bu en fazla log n kez olabilir. Tersini yaparsak ağaçlar zincire dönebilir.

### Yönsüz bir graph'ta döngü olup olmadığını Union-Find ile nasıl anlarsın?

Kenarları tek tek gez. Her u–v kenarı için `find(u) == find(v)` ise u ve v zaten bağlıdır ve bu kenar bir döngü kapatır. Değilse `union(u, v)` yap. Hiçbir kenarda eşitlik çıkmazsa graph döngüsüzdür.

### 5 eleman, `union(0,1) union(1,2) union(3,4) union(2,4)` sonrası kaç grup vardır?

İlk üç birleşmeden sonra {0,1,2} ve {3,4}. `union(2,4)` ikisini birleştirir: **1 grup**.
