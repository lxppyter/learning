# Dynamic programming: climbing stairs

Büyük bir soruyu küçük alt sorulara bölüp her alt sorunun cevabını **bir kez** hesaplayıp saklamak. Merdiven sorusu bu fikrin en küçük örneğidir: üstel süren bir hesabı O(n)'e indirir.

## Senaryo

Mina 5 basamaklı bir merdiveni her seferinde 1 ya da 2 basamak çıkarak bitiriyor. Kaç farklı şekilde çıkabileceğini merak ediyor.

Denemeye başlıyor ve bir şey fark ediyor: 5. basamağa yalnızca iki yerden gelinebilir. Ya 4. basamaktan 1 adımla, ya 3. basamaktan 2 adımla. Yani:

**5'e çıkma yolları = 4'e çıkma yolları + 3'e çıkma yolları**

Artık yolları tek tek saymasına gerek yok.

## Doğrudan yazınca ne oluyor?

`f(n) = f(n−1) + f(n−2)` kuralını recursive yazarsak aynı sorular tekrar tekrar sorulur:

```
f(5)
├─ f(4)
│  ├─ f(3)
│  │  ├─ f(2)
│  │  └─ f(1)
│  └─ f(2)
└─ f(3)          ← ikinci kez
   ├─ f(2)       ← üçüncü kez
   └─ f(1)
```

n = 50 için çağrı sayısı **40 milyarı** geçer. Oysa cevabı bilinmesi gereken yalnızca 50 farklı soru var.

## Çözüm: cevabı sakla

İki yazım var, fikir aynı.

**Memoization (yukarıdan aşağı):** recursive yaz, her cevabı bir tabloya not et, sorulmadan önce tabloya bak.

**Tabulation (aşağıdan yukarı):** en küçük sorudan başla, tabloyu doldura doldura git.

| n | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| f(n) | 1 | 2 | 3 | 5 | 8 |

Mina'nın cevabı **8**. Tabloyu doldururken yalnızca son iki değer gerektiği için tabloyu bile tutmaya gerek yok; iki değişken yeter: O(1) alan.

## Dynamic programming ne zaman işe yarar?

İki şart birlikte gerekir:

1. **Çakışan alt problemler** (overlapping subproblems): aynı küçük soru birden çok kez soruluyor.
2. **En iyi alt yapı** (optimal substructure): büyük sorunun cevabı, küçük soruların cevaplarından kurulabiliyor.

[Merge sort](/topics/algo-merge-sort/) da problemi böler, ama parçaları birbirinden farklıdır. Saklanacak bir şey olmadığı için o dynamic programming değildir.

## Her DP sorusunda dört soru

1. **Durum:** tabloda ne saklıyorum? Cümleyle söyle: "f(i) = i. basamağa çıkmanın yol sayısı."
2. **Geçiş:** f(i), daha küçük hangi durumlardan gelir?
3. **Başlangıç:** kuralla hesaplanamayan en küçük durumlar neler?
4. **Cevap:** tablonun hangi hücresi?

Zorluk neredeyse her zaman birinci sorudadır. Durumu doğru tanımlayan, geçişi çoğu zaman kendiliğinden bulur.

## Bir adım ileri: para üstü

Elinde 1, 5 ve 6 liralık madenî paralar var. 10 lirayı **en az** kaç parayla ödersin?

Akla gelen ilk yöntem en büyükten başlamaktır: 6 + 1 + 1 + 1 + 1 = 5 para. Oysa 5 + 5 = **2 para**. Greedy seçim burada yanılır.

- Durum: f(x) = x lirayı ödemek için en az para sayısı.
- Geçiş: f(x) = 1 + en küçük f(x − para), her para türü için.
- Başlangıç: f(0) = 0.
- Cevap: f(10).

| x | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| f(x) | 0 | 1 | 2 | 3 | 4 | 1 | 1 | 2 | 3 | 4 | **2** |

Geçişin ayrıntıları, hangi paraların verileceği ve "kaç farklı şekilde?" sorusu: [coin change](/topics/algo-dp-coin-change/).

## Nerede kullanılır

- `git diff` ve yazım düzeltme: iki metnin ortak kısmını ve uzaklığını bulmak ([longest common subsequence](/topics/algo-dp-lcs/)).
- DNA dizilerini hizalamak.
- Kısıtlı bütçeyle en değerli seçimi yapmak ([knapsack](/topics/algo-dp-knapsack/)).
- [Bellman-Ford](/topics/algo-bellman-ford/) gibi en kısa yol algoritmaları.

## Artıları

- Üstel süren hesapları polinom süreye indirir.
- Bütün ihtimalleri hesaba kattığı için en iyi sonucu garanti eder.
- Çözüm küçük, test edilebilir bir kuraldan oluşur.

## Eksileri

- Durum sayısı kadar bellek ister.
- Doğru durumu bulmak pratik gerektirir.
- Alt problemler çakışmıyorsa hiçbir kazancı yoktur.

## Tuzaklar

- Durumu net tanımlamadan kod yazmak. Tablonun hücresinin ne anlama geldiğini bir cümleyle söyleyemiyorsan dur.
- Başlangıç değerlerini yanlış seçmek. Para üstünde ulaşılamayan tutarlar 0 değil **sonsuz** ile başlamalı.
- Tabloyu yanlış sırada doldurmak. Bir hücreyi hesaplarken ihtiyaç duyduğu hücreler hazır olmalı.
- Memoization'da sonucu kaydetmeyi unutmak. Kod doğru sonuç verir ama yine üstel sürer.

## Kendini sına

### Mina bir seferde 1, 2 ya da 3 basamak çıkabilseydi 4 basamak için kaç yol olurdu?

f(n) = f(n−1) + f(n−2) + f(n−3). f(0) = 1, f(1) = 1, f(2) = 2, f(3) = 4, f(4) = 4 + 2 + 1 = **7**.

### f(0) neden 1? Sıfır basamak için "0 yol" demek daha doğal değil mi?

Boş merdiveni bitirmenin tek bir yolu vardır: hiç adım atmamak. Kural da bunu ister: f(2) = f(1) + f(0) = 2 olabilmesi için f(0) = 1 olmalı. 0 alsaydık f(2) = 1 çıkardı ve "2'lik tek adım" yolu kaybolurdu.

### Para üstünde hangi para birimleriyle greedy yöntem doğru sonuç verir?

Her tutarda en büyük parayı almanın en iyi olduğu sistemlerde; günlük para sistemleri (1, 5, 10, 25, 50 gibi) böyle tasarlanmıştır. Rastgele bir para kümesi için garanti yoktur, o yüzden dynamic programming gerekir. Bkz. [greedy](/topics/pattern-greedy/).
