# Longest increasing subsequence

Bir dizide sırayı bozmadan, aradakileri atlayarak seçilebilecek en uzun **artan** kısmı bulmak. Düz dynamic programming O(n²)'dir; binary search eklenince O(n log n)'e iner.

## Senaryo

Kaan bir koşu uygulaması yazıyor. Kullanıcının günlük koşu mesafeleri şöyle:

`3, 1, 4, 2, 5, 9, 6`

Uygulama "en uzun gelişim serin" diye bir rozet verecek: kötü günler atlanabilir, ama seçilen her gün bir öncekinden **uzun** olmalı. Kaan'ın ilk kodu yalnızca arka arkaya gelen günlere bakıyor ve 2, 5, 9 ile 3 gün buluyor.

Oysa 1, 2, 5, 6 günleri seçilirse seri **4** gün oluyor.

## Düz çözüm: hangi serinin sonuna eklenirim?

Her eleman için şunu soralım: "Seri **tam burada bitseydi** en fazla kaç uzunlukta olurdu?" Kendimden önce gelen ve benden küçük olan her elemanın serisine eklenebilirim; en uzununu seçerim.

- **Durum:** f(i) = i'inci elemanda **biten** en uzun artan seri.
- **Geçiş:** f(i) = 1 + en büyük f(j), j < i ve a[j] < a[i] için. Öyle biri yoksa 1.
- **Cevap:** f(n − 1) değil, **bütün** f değerlerinin en büyüğü.

| a | 3 | 1 | 4 | 2 | 5 | 9 | 6 |
|---|---|---|---|---|---|---|---|
| f | 1 | 1 | 2 | 2 | 3 | **4** | **4** |

Her eleman öncekilerin hepsine baktığı için O(n²). 100.000 elemanda 5 milyar karşılaştırma.

## Fikir: küçük biten seri daha değerlidir

Aynı uzunlukta iki seri düşün: biri 4 ile, diğeri 2 ile bitiyor. 2 ile bitene eklenebilecek eleman daha çoktur. O yüzden her uzunluk için yalnızca **en küçük bitişi** saklamak yeter. Bu listeye `tails` diyelim.

Yeni bir x geldiğinde iki ihtimal var:

- x hepsinden büyükse sona eklenir: en uzun seri bir uzadı.
- Değilse, x'ten küçük olmayan **ilk** değerin yerine geçer: aynı uzunluk, daha küçük bitiş.

| Gelen | tails | Ne oldu? |
|---|---|---|
| 3 | 3 | eklendi |
| 1 | 1 | 3'ün yerine geçti |
| 4 | 1, 4 | eklendi |
| 2 | 1, 2 | 4'ün yerine geçti |
| 5 | 1, 2, 5 | eklendi |
| 9 | 1, 2, 5, 9 | eklendi |
| 6 | 1, 2, 5, 6 | 9'un yerine geçti |

`tails` her zaman sıralıdır, o yüzden doğru yeri [binary search](/topics/algo-binary-search/) ile buluruz. Eleman başına O(log n), toplam **O(n log n)**.

## tails cevabın kendisi değildir

Uzunluğu doğrudur, ama içindekiler gerçek bir seri olmayabilir. `[2, 3, 1]` için tails sonunda `[1, 3]` olur. Oysa 1, dizide 3'ten **sonra** gelir; böyle bir seri yok.

Serinin kendisini bulmak için her elemana, eklendiği anda kendinden bir kısa serinin sonundaki elemanı **önceki** olarak not ederiz. Sonra son elemandan geriye doğru bu notları izleriz.

## İki boyutta: iç içe zarflar

Bir zarf diğerinin içine, hem eni hem boyu **küçükse** girer. En fazla kaç zarf iç içe konur?

Zarfları ene göre sırala, sonra boylarda en uzun artan seriyi bul. Tek incelik: enleri **eşit** olanları boya göre **büyükten küçüğe** sırala. Böylece aynı enden iki zarf artan bir seride birlikte yer alamaz.

`(5,4) (6,4) (6,7) (2,3)` → sıralı hâli `(2,3) (5,4) (6,7) (6,4)` → boylar `3, 4, 7, 4` → cevap **3**.

## Nerede kullanılır

- Gürültülü verideki eğilimi ölçmek: satış, sıcaklık, performans.
- `git`'in patience diff yöntemi: iki dosyada birer kez geçen satırları eşlemek.
- Arayüz kütüphanelerinde liste güncellemesi: en az elemanı taşıyarak yeni sıraya geçmek.

## Artıları

- O(n log n) ile milyonlarca elemanda çalışır.
- Yalnızca uzunluk gerekiyorsa kod on satırı geçmez.
- Sıralamayla birleşince iki boyutlu soruları da çözer.

## Eksileri

- Hızlı çözümün neden doğru olduğu ilk bakışta görünmez.
- Serinin kendisi için ek bir dizi ve geriye yürüyüş gerekir.

## Tuzaklar

- Düz çözümde cevabı son hücreden okumak. En uzun seri son elemanda bitmeyebilir; en büyüğü al.
- `tails`'i cevap diye döndürmek. Uzunluğu doğru, içeriği yanlış olabilir.
- Eşit değerleri yanlış ele almak. Kesin artan seride lower bound, eşitliğe izin varsa upper bound kullanılır.
- Arka arkaya gelen artışla karıştırmak. O soru tek geçişlik bir [sliding window](/topics/pattern-sliding-window/)'dur.

## Kendini sına

### `[5, 4, 3, 2, 1]` için `tails` nasıl değişir?

Her yeni eleman öncekinin yerine geçer: [5], [4], [3], [2], [1]. Uzunluk hep **1**, yani cevap 1.

### Bir diziyi artan hâle getirmek için en az kaç eleman silmek gerekir?

Kalanlar artan bir subsequence olmalı, en çok elemanın kalması da onun en uzunu demek. Cevap **n − LIS**. Koşu örneğinde 7 − 4 = 3.

### Bu soruyu longest common subsequence ile çözebilir misin?

Evet. Dizinin sıralı ve tekrarsız hâlini çıkar; dizinin kendisiyle [longest common subsequence](/topics/algo-dp-lcs/)'i, en uzun artan seridir. Doğru sonuç verir ama O(n²)'dir, tails yöntemi kadar hızlı değildir.
