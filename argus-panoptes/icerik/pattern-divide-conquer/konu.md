# Divide and conquer

Soruyu **bağımsız** parçalara bölmek, her parçayı aynı yöntemle çözmek, sonra cevapları birleştirmek. Merge sort, quick sort ve binary search'ün ortak fikri.

## Senaryo

Nehir bir film uygulaması yazıyor. İki kişinin zevkinin ne kadar benzediğini ölçmek istiyor: ikisi de aynı filmleri sıralamış. Ters düştükleri **çift** sayısı ne kadar azsa zevkleri o kadar yakın.

Bir kişinin sırasını 1, 2, 3, 4 diye yazınca diğerininki `[3, 1, 4, 2]` oluyor. Küçük bir sayının solunda duran her büyük sayı, ters düşülen bir çift: (3,1), (3,2), (4,2). Toplam 3.

10.000 film için bütün çiftlere bakmak 50 milyon karşılaştırma ediyor; üstelik bunu binlerce kullanıcı için yapması gerekiyor.

## Üç adım

1. **Böl:** listeyi ortadan ikiye ayır.
2. **Çöz:** iki yarıyı aynı fonksiyonla çöz. Tek elemanlık listenin cevabı bellidir.
3. **Birleştir:** iki yarının cevabından bütünün cevabını kur.

Ters çiftler üç yerde olabilir: ikisi de solda, ikisi de sağda, ya da **biri solda biri sağda**. İlk ikisini recursion sayar. Asıl iş üçüncüsüdür.

## Birleştirirken saymak

İki yarı da sıralıysa karşıya geçen çiftleri saymak kolaydır. `[1, 3]` ile `[2, 4]` birleşirken:

| Alınan | Nereden | Solda kalan | Eklenen çift |
|---|---|---|---|
| 1 | sol | 3 | 0 |
| 2 | sağ | 3 | **1** |
| 3 | sol | | 0 |
| 4 | sağ | | 0 |

Sağdan bir eleman alındığında, solda kalan **herkes** ondan büyüktür. Tek tek saymadan hepsini ekleriz. `[3, 1]` ve `[4, 2]` yarılarının kendi içinde de birer ters çift var: 1 + 1 + 1 = 3.

Bu, [merge sort](/topics/algo-merge-sort/)'un kendisidir; yanına tek bir toplama eklendi. O(n log n).

## Hızını hesaplamak

Üç şeye bak: kaç parçaya bölünüyor, parçaların boyu ne, birleştirmek kaça mal oluyor?

| Bölme | Birleştirme | Toplam | Örnek |
|---|---|---|---|
| 2 yarı | O(n) | O(n log n) | merge sort |
| 2 yarı | O(1) | O(n) | en büyük eleman |
| 1 yarı | O(1) | O(log n) | [binary search](/topics/algo-binary-search/) |
| 1 yarı | O(n) | O(n) | [quickselect](/topics/algo-quickselect/) |
| 3 yarı | O(n) | O(n^1.58) | büyük sayıları hızlı çarpmak (Karatsuba) |

2 yarı ve O(n) birleştirmede log n seviye vardır, her seviyede toplam n iş yapılır. Bu tablonun genel kuralına master theorem denir.

## Parçadan ne döndürmeli?

Toplamı en büyük olan parçayı ararken yalnızca "en iyi toplam"ı döndürmek yetmez: en iyi parça ortadaki çizgiyi aşabilir. Her yarıdan dört şey isteriz:

- **sum:** hepsinin toplamı
- **prefix:** baştan başlayan en iyi parça
- **suffix:** sonda biten en iyi parça
- **best:** en iyi parça

Ortayı aşan en iyi parça = solun suffix'i + sağın prefix'i. Dört değer de O(1)'de birleşir, toplam O(n).

Tek sorgu için [tek geçişlik yöntem](/topics/algo-dp-climbing-stairs/) daha basittir. Ama bu dört değeri bir [segment tree](/topics/ds-segment-tree/)'ye koyarsan liste değişirken de cevap verebilirsin.

## Dynamic programming'den farkı

Divide and conquer'da parçalar birbirinden **bağımsızdır**; aynı alt soru iki kez gelmez. Alt sorular tekrar ediyorsa cevapları saklamak gerekir: o zaman [dynamic programming](/topics/algo-dp-climbing-stairs/) olur.

## Nerede kullanılır

- MapReduce: veriyi makinelere böl, her biri kendi payını çözsün, sonuçları birleştir.
- Çok çekirdekli işlemcide paralel sıralama.
- FFT: ses ve görüntü işlemenin temeli.

## Artıları

- Birçok O(n²) işi O(n log n)'e indirir.
- Parçalar bağımsız olduğu için paralel çalıştırılabilir.
- Doğruluğunu göstermek kolaydır: küçükler doğruysa büyük de doğrudur.

## Eksileri

- Recursion call stack kullanır.
- Birleştirme adımını bulmak her zaman kolay değildir.
- Küçük listelerde basit döngüden yavaş kalır.

## Tuzaklar

- Ortayı aşan cevapları unutmak. En çok yapılan hata budur.
- Her seviyede array'i gereksiz yere kopyalamak. Bellek ve süre artar; index aralığı vermek daha ucuzdur.
- Dengesiz bölmek. Her seferinde tek eleman ayırırsan log n değil n seviye olur: O(n²).
- Ters çift sayısının taşması. 100.000 elemanda yaklaşık 5 milyar çift olabilir, 32 bit'e sığmaz.

## Kendini sına

### Sıralı bir listede kaç ters çift vardır, tersten sıralı olanda kaç?

Sıralıda 0. Tersten sıralıda bütün çiftler terstir: n · (n − 1) / 2. 5 elemanda 10.

### Birleştirirken eşit elemanlardan neden soldakini önce almalıyız?

Eşit çift ters sayılmaz. Sağdakini önce alsaydık, solda kalan eşit elemanı da ters diye sayardık.

### `[2, −5, 4 | −1, 3, −6]` ortadan bölününce toplamı en büyük parça nereden gelir?

Ortayı aşan seçenekten. Solun suffix'i 4, sağın prefix'i −1 + 3 = 2; toplam **6**. Tek başına solun en iyisi 4, sağınki 3.
