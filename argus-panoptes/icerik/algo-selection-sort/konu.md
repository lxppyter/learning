# Selection sort

Kalanların en küçüğünü bul, sıradaki yere koy, tekrarla. Her zaman O(n²) karşılaştırma yapar, ama yer değiştirme sayısı en fazla n − 1'dir: yazmanın pahalı olduğu yerde işe yarayan tek özelliği budur.

## Senaryo

Pelin'in kitaplığında karışık duran 30 kalın ansiklopedi cildi var. Ciltler ağır; her taşıma yorucu. Bakmak ise bedava.

Pelin bütün ciltlere göz gezdirip 1. cildi buluyor ve en sola koyuyor; oradaki cildi de 1. cildin boşalan yerine. Sonra kalanlar arasında 2. cildi arıyor. Her turda çok **bakıyor**, ama yalnızca bir kez **taşıyor**.

[Bubble sort](/topics/algo-bubble-sort/) yapsaydı ciltleri yüzlerce kez yer değiştirirdi.

## Adım adım: [29, 10, 14, 37, 13]

Kalın yazılanlar yerine oturmuş kısım.

| Tur | Kalanların en küçüğü | Yer değiştirme | Array |
|---|---|---|---|
| 1 | 10 | 29 ↔ 10 | [**10**, 29, 14, 37, 13] |
| 2 | 13 | 29 ↔ 13 | [**10, 13**, 14, 37, 29] |
| 3 | 14 | gerek yok | [**10, 13, 14**, 37, 29] |
| 4 | 29 | 37 ↔ 29 | [**10, 13, 14, 29, 37**] |

Son eleman kendiliğinden yerindedir. 5 eleman için 3 yer değiştirme yetti.

## Neden her zaman O(n²)?

En küçüğü bulmak için kalanların **hepsine** bakmak gerekir; array'in sıralı olması bunu değiştirmez. Karşılaştırma sayısı her girdide aynıdır:

(n − 1) + (n − 2) + … + 1 = **n(n − 1)/2**

| | Bubble sort | Selection sort | Insertion sort |
|---|---|---|---|
| En iyi durum | O(n) | O(n²) | O(n) |
| En kötü durum | O(n²) | O(n²) | O(n²) |
| En fazla yer değiştirme | O(n²) | O(n) | O(n²) kaydırma |
| Stable mı? | evet | hayır | evet |

## Neden stable değil?

`[5a, 5b, 2]` array'inde ilk tur en küçük olan 2'yi başa getirir ve 5a'yı 2'nin yerine **fırlatır**: `[2, 5b, 5a]`. İki 5'in sırası değişti. Uzak mesafeli yer değiştirme, aradaki eşit elemanların üzerinden atlar.

## Daha iyisi: en küçüğü hızlı bulmak

Selection sort'un bütün zamanı "kalanların en küçüğünü bul" adımında geçer. Bu adımı O(n) yerine O(log n) yapan bir yapı biliyoruz: [heap](/topics/ds-heap/). Aynı fikri heap ile uygulayınca ortaya [heap sort](/topics/algo-heap-sort/) çıkar ve toplam O(n log n)'e iner. Doğru data structure, aynı algoritmayı bambaşka bir sınıfa taşır.

## Nerede kullanılır

- Yazmanın okumadan çok daha pahalı ya da yıpratıcı olduğu bellekler (örneğin EEPROM).
- Büyük kayıtların taşınmasının masraflı olduğu küçük listeler.
- İlk k en küçük elemanın gerektiği küçük durumlar: k turdan sonra durulabilir.

## Artıları

- En fazla n − 1 yer değiştirme.
- Ek bellek gerektirmez, çok basittir.
- Süresi girdiden bağımsız ve öngörülebilir.

## Eksileri

- Sıralı array'de bile O(n²) karşılaştırma.
- Stable değildir.
- Küçük listelerde bile insertion sort genellikle daha hızlıdır.

## Tuzaklar

- En küçüğün **değerini** tutup index'ini tutmamak. Yer değiştirmek için index gerekir.
- İç döngüde her küçük eleman görüldüğünde yer değiştirmek. Doğru sonuç verir, ama algoritmanın tek üstünlüğü olan az yazmayı yok eder. Önce bul, tur sonunda bir kez değiştir.
- "Sıralı array'i hızlı fark eder" sanmak. Bu bubble ve insertion sort'un özelliğidir.

## Kendini sına

### 100 elemanlı bir array'de kaç karşılaştırma ve en fazla kaç yer değiştirme yapılır?

Karşılaştırma: 100 × 99 / 2 = **4.950**, girdi ne olursa olsun. Yer değiştirme: en fazla **99**.

### En büyük 3 elemanı bulmak için selection sort'u nasıl değiştirirsin? Maliyeti ne olur?

En küçük yerine en büyüğü seçip yalnızca **3 tur** çalıştırırım: yaklaşık 3n karşılaştırma, O(n · k). k büyüdükçe [top K elements](/topics/pattern-top-k-elements/) pattern'ındaki heap yöntemi (O(n log k)) öne geçer.

### Selection sort'u stable yapabilir misin? Bedeli ne olur?

Evet: en küçüğü bulunca yer değiştirmek yerine, aradaki elemanları bir sağa kaydırıp en küçüğü boşalan yere koyarım. Eşit elemanların sırası korunur, ama her tur O(n) yazma yapar; az yazma üstünlüğü kaybolur.
