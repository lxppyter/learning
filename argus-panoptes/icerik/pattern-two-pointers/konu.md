# Two pointers

Bir array'i iki index ile gezip, iç içe iki döngü gerektiren soruları tek geçişte çözmek. İki index ya uçlardan birbirine yaklaşır ya da aynı yönde farklı hızlarda ilerler. O(n²) yerine O(n), ek bellek olmadan.

## Senaryo

Gökhan bir hediye kampanyası hazırlıyor. Fiyatları küçükten büyüğe sıralı bir ürün listesi var ve toplamı **tam 100 lira** eden iki ürün arıyor.

İlk kodu her ürünü diğer hepsiyle topluyor. 50.000 üründe bu 1,25 milyar toplama demek.

Sonra listeye bakarken en ucuz ürünü en pahalısıyla topluyor: 5 + 110 = 115, fazla. Aklından şu geçiyor: "110 liralık ürün, **en ucuzla** bile 100'ü aşıyorsa hiçbir ürünle 100 etmez." Tek bir toplamayla bir ürünü tamamen eledi.

## Uçlardan yaklaşmak

Fiyatlar `[5, 20, 35, 45, 60, 80, 110]`, hedef 100:

| Adım | Sol | Sağ | Toplam | Karar |
|---|---|---|---|---|
| 1 | 5 | 110 | 115 | fazla, sağı sola al |
| 2 | 5 | 80 | 85 | az, solu sağa al |
| 3 | 20 | 80 | 100 | bulundu |

Her adım bir elemanı **kesin olarak** eler. En fazla n adım.

Bunun çalışmasının sebebi sıralı olmasıdır. Toplam fazlaysa sağdaki elemanı, kalan en küçükle bile kullanamıyoruz demektir. Toplam azsa soldakini, kalan en büyükle bile kullanamıyoruz.

## Aynı yönde: okuyan ve yazan

İkinci biçimde iki index de soldan başlar. Biri her elemanı **okur**, diğeri yalnızca tutulacak elemanların **yazılacağı** yeri gösterir. Sıralı array'den tekrarları yerinde silelim:

| Okunan | Tutulsun mu? | Array'in başı | yaz |
|---|---|---|---|
| 1 | evet | [1] | 1 |
| 1 | hayır | [1] | 1 |
| 2 | evet | [1, 2] | 2 |
| 2 | hayır | [1, 2] | 2 |
| 3 | evet | [1, 2, 3] | 3 |

Yazan hiçbir zaman okuyanı geçemez, bu yüzden henüz okunmamış bir elemanın üstüne yazılmaz.

## Üçlü toplam

"Toplamı 0 olan üç sayı" sorusu, bir elemanı sabitleyip kalan ikisini two pointers ile aramaya dönüşür: n eleman × O(n) = **O(n²)**. Brute force O(n³) olurdu. Aynı üçlüyü iki kez bulmamak için sabitlenen ve bulunan değerlerin tekrarları atlanır.

## Ne zaman aklına gelmeli?

- Array **sıralı** ve bir **çift** (ya da üçlü) aranıyor.
- Baştan ve sondan simetrik karşılaştırma var (palindrom).
- Array'i **yerinde** süzmek ya da bölmek isteniyor.
- İki sıralı array birleştiriliyor ya da kesiştiriliyor.

Array sıralı değilse ve yalnızca değerler soruluyorsa, önce sıralamak (O(n log n)) ya da [hash table](/topics/ds-hashmap/) kullanmak (O(n) süre, O(n) bellek) arasında seçim yaparsın. Index'ler soruluyorsa sıralamak onları karıştırır; hash table daha uygundur.

## Nerede kullanılır

- [Merge sort](/topics/algo-merge-sort/)'un birleştirme adımı ve [quick sort](/topics/algo-quick-sort/)'un partition'ı.
- Veritabanlarında sıralı iki tablonun birleştirilmesi (merge join).
- İki sıralı kayıt listesinin farkını ya da kesişimini çıkarmak.
- Metin düzenleyicilerde ve temizleme işlerinde yerinde süzme.

## Artıları

- O(n²) çift aramalarını O(n)'e indirir.
- Ek bellek kullanmaz.
- Her adımın neden güvenli olduğu kolayca gösterilebilir.

## Eksileri

- Uçlardan yaklaşan biçim sıralı veri ister.
- Hangi index'in ilerleyeceğine dair net bir kural yoksa uygulanamaz.
- Birden çok çözüm isteniyorsa tekrarları atlamak dikkat gerektirir.

## Tuzaklar

- Sıralı olmayan array'de uçlardan yaklaşmak. Hata vermez, cevapları kaçırır.
- `lo <= hi` yazmak. İki index aynı elemana gelince o eleman kendisiyle eşleşir; farklı iki eleman isteniyorsa `lo < hi`.
- Üçlü toplamda tekrarları atlamamak: aynı üçlü defalarca döner.
- Tekrar atlarken sınırı kontrol etmemek ve array'in dışına çıkmak.

## Kendini sına

### `[1, 4, 6, 8, 11]` içinde toplamı 12 olan çifti adım adım bul.

1 + 11 = 12: ilk adımda bulundu. Hedef 14 olsaydı: 1 + 11 = 12 az → 4 + 11 = 15 fazla → 4 + 8 = 12 az → 6 + 8 = **14** bulundu.

### "En çok su tutan kap" sorusunda (iki çubuk arası alan) neden kısa olan taraf ilerletilir?

Alan = genişlik × **kısa** çubuk. Uzun tarafı ilerletirsen genişlik azalır, yükseklik ise hâlâ kısa çubukla sınırlıdır; alan büyüyemez. Kısa olanı ilerletmek, daha iyi bir sonuca giden tek ihtimaldir.

### Bir çiftin farkının 5 olup olmadığını sıralı array'de nasıl ararsın?

İki index de soldan başlar. Fark 5'ten küçükse sağdakini, büyükse soldakini ilerletirim. Uçlardan başlamak burada işe yaramaz: farkı küçültmek için iki uç da hareket ettirilebilir, hangisinin güvenli olduğu belli olmaz.
