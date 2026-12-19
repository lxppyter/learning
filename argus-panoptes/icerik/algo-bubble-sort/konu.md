# Bubble sort

Yan yana iki elemanı karşılaştırıp yanlış sıradaysa yer değiştirmek ve bunu hiç değişiklik kalmayana kadar tekrarlamak. Anlaması en kolay sıralama, büyük veride ise en yavaşlardan biri: O(n²).

## Senaryo

Beden eğitimi öğretmeni Hakan, sınıfı boy sırasına dizmek istiyor ama öğrencileri tek tek yerleştirmekle uğraşmak istemiyor. Basit bir kural koyuyor: "Herkes sağındakine baksın. Senden kısaysa yer değiştirin."

Sıranın başından sonuna bir kez geçiliyor. En uzun öğrenci, önüne gelen herkesle yer değiştire değiştire kendini en sağda buluyor. İkinci turda ikinci en uzun yerini buluyor. Birkaç turdan sonra kimse yer değiştirmiyor: sıra hazır.

Hakan farkında olmadan bubble sort çalıştırdı. 25 öğrencide gayet iyi. 25.000 öğrencide akşam olurdu.

## Adım adım: [5, 1, 4, 2]

**1. tur:**

| Karşılaştırma | Sonuç |
|---|---|
| 5 ile 1 | yer değiştir → [1, 5, 4, 2] |
| 5 ile 4 | yer değiştir → [1, 4, 5, 2] |
| 5 ile 2 | yer değiştir → [1, 4, 2, **5**] |

En büyük eleman 5, baloncuk gibi sona yükseldi. Adı buradan gelir. Artık yeri kesin.

**2. tur:** 1 ile 4 kalır, 4 ile 2 yer değiştirir → [1, 2, **4, 5**].

**3. tur:** 1 ile 2 kalır. Hiç yer değiştirme olmadı: **dur**.

## İki küçük iyileştirme

1. **Sonu atla.** k turdan sonra en büyük k eleman yerindedir; onlara tekrar bakmaya gerek yok.
2. **Erken dur.** Bir turda hiç yer değiştirme olmadıysa dizi sıralıdır.

İkinci iyileştirme, zaten sıralı bir dizide işi tek tura indirir: **O(n)**.

## Maliyet

| Durum | Karşılaştırma |
|---|---|
| Zaten sıralı | n − 1 → O(n) |
| Ortalama | yaklaşık n²/2 → O(n²) |
| Ters sıralı | n(n − 1)/2 → O(n²) |

1.000 elemanda en kötü 500 bin karşılaştırma. 1.000.000 elemanda 500 **milyar**. [Merge sort](/topics/algo-merge-sort/) aynı işi 20 milyon civarında karşılaştırmayla yapar.

> Yer değiştirme sayısı tam olarak dizideki ters çift (inversion) sayısına eşittir. Her yer değiştirme bir ters çifti düzeltir, ne fazla ne az.

## Neden öğreniyoruz?

Gerçek kodda bubble sort kullanılmaz. Küçük dizilerde bile insertion sort daha iyidir. Yine de öğrenmeye değer, çünkü üç kavramı en çıplak hâliyle gösterir: döngü değişmezi (invariant: "her turdan sonra sondaki k eleman yerinde"), kararlılık ve O(n²)'nin gerçekte ne demek olduğu.

## Nerede kullanılır

- Eğitimde: sıralama, karmaşıklık ve döngü değişmezi anlatırken.
- Bir dizinin sıralı olup olmadığını kontrol edip neredeyse sıralıysa düzeltirken.
- Çok küçük gömülü sistemlerde, birkaç elemanlı listelerde.

## Artıları

- Birkaç satırda, ek bellek kullanmadan yazılır: O(1) alan.
- Kararlı (stable): eşit elemanların sırası değişmez.
- Zaten sıralı diziyi tek turda fark eder.

## Eksileri

- Ortalama ve en kötü durumda O(n²).
- Çok sayıda yer değiştirme (yazma) yapar.
- Pratikte insertion sort aynı sınıftaki en iyi seçenektir.

## Tuzaklar

- Erken durma bayrağını turun **başında** sıfırlamayı unutmak. Bayrak bir kez true olunca hep true kalır ve erken durma hiç çalışmaz.
- İç döngüyü son elemana kadar götürmek. `a[j + 1]`'e bakıldığı için j en fazla `n − 2` olabilir; yoksa dizinin dışına çıkılır.
- Karşılaştırmada `>=` kullanmak. Eşit elemanlar da yer değiştirir, kararlılık bozulur ve eşit elemanlı dizide algoritma erken duramaz.
- "Küçük veride sorun olmaz" deyip üretime koymak. Veri büyür, kod kalır.

## Kendini sına

### [3, 2, 1] için kaç yer değiştirme yapılır?

Ters çiftler: (3,2), (3,1), (2,1). Toplam **3** yer değiştirme. Adımlar: [2,3,1] → [2,1,3] → [1,2,3].

### "Kararlı sıralama" neden önemlidir? Bir örnek ver.

Siparişleri önce tarihe, sonra müşteriye göre sıraladığını düşün. İkinci sıralama kararlıysa, aynı müşterinin siparişleri kendi içinde tarih sırasını **korur**. Kararlı değilse ilk sıralama boşa gider.

### En küçük eleman dizinin en sonundaysa bubble sort neden yavaştır?

Soldan sağa geçişte büyükler hızla sağa taşınır, ama küçük bir eleman her turda yalnızca **bir** adım sola gelir. En sondaki en küçük eleman başa ulaşmak için n − 1 tur bekler; erken durma işe yaramaz.
