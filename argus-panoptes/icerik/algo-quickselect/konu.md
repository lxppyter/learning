# Quickselect

Listenin **k'ıncı küçük** elemanını, listeyi tamamen sıralamadan bulmak. Quick sort gibi böler ama yalnızca aranan tarafa devam eder: ortalama O(n).

## Senaryo

Barış bir API'nin p95 latency'sini raporluyor: "İsteklerin %95'i şu süreden hızlı cevaplandı." Elinde 10 milyon ölçüm var. Hepsini sıralayıp 9.500.000'inciye bakıyor.

Rapor doğru ama sıralama yaklaşık 230 milyon karşılaştırma ediyor. Barış'ın istediği **tek bir sayı**; kalan 9.999.999 ölçümün kendi arasındaki sırası hiç umurunda değil.

## Fikir: bir tarafı tamamen unut

[Quick sort](/topics/algo-quick-sort/)'un ayırma adımından sonra küçükler solda, büyükler sağda, pivot kendi yerindedir. Aradığımız index hangi taraftaysa yalnızca oraya gideriz.

`[7, 2, 9, 4, 3, 8]` içinde index 2 (üçüncü küçük):

| Bakılan | Pivot | Küçükler | Pivotun yeri | Karar |
|---|---|---|---|---|
| 7 2 9 4 3 8 | 7 | 2, 4, 3 | 3 | 2 < 3, sola git |
| 2 4 3 | 3 | 2 | 1 | 2 > 1, sağa git |
| 4 | 4 | | 2 | bulundu: **4** |

9 ile 8'in sırasına hiç bakmadık.

## Neden O(n)?

Pivot ortalara denk gelirse her adımda liste yarıya iner: n + n/2 + n/4 + … Bu toplam **2n**'yi geçmez. Quick sort iki tarafa da gittiği için her seviyede n iş yapar ve log n seviyesi vardır.

Pivot her seferinde en uçtan gelirse adım başına tek eleman elenir: O(n²). Rastgele pivot seçmek bunu pratikte imkânsız kılar.

## Üçe ayırmak

Bir milyon ölçümün yarısı aynı değerse, "küçükler ve diğerleri" diye ikiye ayırmak eşitleri hep bir tarafa yığar ve O(n²)'ye düşer. Bu yüzden üçe ayrılır:

```
küçükler | eşitler | büyükler
         lt       gt
```

Aranan index eşitlerin içine düşüyorsa iş biter. Bütün değerler aynıysa tek geçişte sonuç gelir.

## Hangi yöntem ne zaman?

| Yöntem | Süre | Ne zaman? |
|---|---|---|
| sıralamak | O(n log n) | veri küçükse ya da sıra zaten gerekiyorsa |
| [boyu k olan heap](/topics/pattern-top-k-elements/) | O(n log k) | veri akıyorsa, belleğe sığmıyorsa |
| quickselect | ortalama O(n) | veri bellekteyse, yalnızca k'ıncı gerekiyorsa |

Quickselect bitince ilk k eleman da solda toplanmış olur, yalnızca sırasızdır. "En yakın k nokta" gibi sorularda bu yeter.

## Nerede kullanılır

- Median ve percentile hesapları.
- "En iyi k" listeleri, sıra önemli değilse.
- C++'ta `std::nth_element`, Rust'ta `select_nth_unstable`, NumPy'da `partition`.

## Artıları

- Ortalama O(n); tam sıralamadan belirgin şekilde hızlı.
- Listeyi değiştirmen sorun değilse ek bellek istemez.
- İlk k elemanı da birlikte verir.

## Eksileri

- En kötü durum O(n²).
- Listenin sırasını değiştirir.
- Veri akıyorsa kullanılamaz.

## Tuzaklar

- "En büyük k'ıncı" ile "en küçük k'ıncı"yı karıştırmak. k'ıncı **büyük**, index olarak `n − k`'dır.
- Sabit pivot seçmek (ilk ya da son eleman). Sıralı listede her zaman en kötü duruma düşer.
- Sağa giderken k'yı küçültmek. Index'ler bütün listeye göre kalıyorsa k değişmez.
- Çağıranın listesini habersiz değiştirmek. Kopyasını al ya da bunu açıkça söyle.

## Kendini sına

### 1.000 ölçümde p95 hangi index'tedir (0'dan sayarak)?

Küçükten büyüğe 950'nci eleman, yani index **949**.

### `[5, 5, 5, 5]` için üçe ayıran sürüm kaç geçiş yapar?

Bir. Pivot 5'tir, herkes "eşitler" grubuna girer ve aranan index o gruptadır.

### Aynı liste için p50, p95 ve p99 isteniyor. Üç kez quickselect mi, bir kez sıralama mı?

Üç quickselect yaklaşık 3 × O(n)'dir ve büyük veride hâlâ daha ucuzdur. Üstelik p50'yi bulduktan sonra p95 için yalnızca sağ tarafa bakmak yeter. Onlarca yüzdelik isteniyorsa bir kez sıralamak daha basittir.
