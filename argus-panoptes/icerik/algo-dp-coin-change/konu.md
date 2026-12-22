# Coin change

Elindeki para türleriyle bir tutarı **en az kaç parayla** ya da **kaç farklı şekilde** ödeyebileceğini bulmak. Her tutarın cevabı daha küçük tutarlardan gelir: O(tutar · para türü).

## Senaryo

Nehir bir içecek otomatının yazılımını geliştiriyor. Otomatta 1, 3 ve 4 liralık jetonlar var ve para üstünü **en az jetonla** vermesi gerekiyor.

İlk sürüm her seferinde verebileceği en büyük jetonu veriyor. 6 lira için: 4 + 1 + 1 = 3 jeton. Bir müşteri ekrana bakıp "3 + 3 verseydin 2 jeton yeterdi" diyor.

Nehir kodu inceliyor. Hata yok; yanlış olan kuralın kendisi.

## En az jeton

Son verilen jetonu düşün. O jeton 1 ise geriye 5, 3 ise 3, 4 ise 2 lira kalmıştı. Hangisi daha az jetonla ödeniyorsa onu seçeriz.

- **Durum:** f(x) = x lirayı ödemek için gereken en az jeton.
- **Geçiş:** f(x) = 1 + en küçük f(x − c), x'e sığan her c jetonu için.
- **Başlangıç:** f(0) = 0; diğer bütün tutarlar başta **sonsuz**.
- **Cevap:** f(6).

| x | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| f(x) | 0 | 1 | 2 | 1 | 1 | 2 | **2** |
| son jeton | | 1 | 1 | 3 | 4 | 1 | 3 |

Hangi jetonların verileceğini bulmak için "son jeton" satırını da saklarız. 6'dan başla: son jeton 3, geriye 3 kaldı. Onun son jetonu da 3, geriye 0 kaldı. Cevap: 3 + 3.

## Kaç farklı şekilde?

Soru "6 lira kaç farklı şekilde ödenir?" olunca jetonları **tek tek sahneye çıkarırız**. Önce yalnızca 1'lerle kaç yol olduğunu bulur, sonra 3'ü, sonra 4'ü ekleriz:

| x | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| yalnızca 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| 1 ve 3 | 1 | 1 | 1 | 2 | 2 | 2 | 3 |
| 1, 3 ve 4 | 1 | 1 | 1 | 2 | 3 | 3 | **4** |

Dört yol: 1+1+1+1+1+1, 3+1+1+1, 3+3 ve 4+1+1.

## Döngü sırası sorunun kendisidir

İki döngü var: jetonlar ve tutarlar. Hangisinin **dışta** olduğu, neyi saydığını belirler.

| Dış döngü | Ne sayılır? | 6 lira için |
|---|---|---|
| jetonlar | combination: 1+1+4 ile 4+1+1 **aynı** | 4 |
| tutarlar | sıralama: 1+1+4 ile 4+1+1 **farklı** | 9 |

Jetonlar dıştaysa 4'lük sahneye çıktığında 1'lerin işi bitmiştir; bir yol yalnızca tek bir sırayla kurulabilir. Tutarlar dıştaysa her tutarda **bütün** jetonlar "son jeton" olmayı dener ve her sıralama ayrı sayılır.

En az jeton sorusunda bu fark etmez, çünkü orada saymıyoruz, en küçüğü alıyoruz.

## Knapsack ile ilişkisi

Coin change, her eşyadan **sınırsız** alınabilen bir [knapsack](/topics/algo-dp-knapsack/) sorusudur. Her jetondan yalnızca bir tane olsaydı tutarları büyükten küçüğe gezmemiz gerekirdi; nedenini o derste görüyoruz.

## Nerede kullanılır

- Otomat, kasa ve ATM'lerde para üstü ya da banknot dağıtımı.
- Sabit boylardaki parçalarla istenen uzunluğu ya da miktarı tamamlamak.
- Bilet ve paket seçiminde en ucuz kombinasyonu bulmak.

## Artıları

- Her para sistemi için doğru sonuç verir.
- Tek boyutlu tablo, birkaç satır kod.
- Bütün küçük tutarların cevabı da yanında gelir.

## Eksileri

- Süre tutarın **değeriyle** büyür: 1 milyar lira için 1 milyar hücre gerekir.
- Küsuratlı tutarlar önce kuruş gibi tam sayılara çevrilmeli.

## Tuzaklar

- Ulaşılamayan tutarları 0 ile başlatmak. En küçüğü ararken hep 0 kazanır; sonsuz ile başlat.
- "Sonsuz" olarak en büyük tam sayıyı kullanıp 1 eklemek. C++ ve Java'da taşar ve negatif olur. `tutar + 1` yeterince büyüktür.
- Combination sayarken tutar döngüsünü dışa almak. 4 yerine 9 bulursun.
- Yol sayısının çok hızlı büyüdüğünü unutmak. Sayarken 64 bit kullan.

## Kendini sına

### 1, 2 ve 5 liralıklarla 5 lira kaç farklı şekilde ödenir?

5, 2+2+1, 2+1+1+1 ve 1+1+1+1+1: **4** yol.

### Yalnızca 5 ve 10 liralıklar varsa 12 lira için tablo ne söyler?

f(12), f(7) ve f(2)'ye bakar; f(7) de f(2)'ye. f(2) hiçbir jetonla ulaşılamadığı için sonsuzdur, o yüzden f(12) de sonsuz kalır. Kod bunu "ödenemez" diye bildirmeli.

### Otomatta her jetondan sınırlı sayıda varsa ne yaparsın?

Her jetonu ayrı bir eşya gibi düşünürsün: 3 tane 4'lük, üç ayrı eşya olur ve her biri en fazla bir kez kullanılır. Bu, 0/1 knapsack'tir.
