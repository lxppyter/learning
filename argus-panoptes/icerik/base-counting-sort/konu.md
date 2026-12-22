# Counting sort & radix sort

Elemanları birbiriyle **karşılaştırmadan** sıralamak. Değerler küçük bir aralıktaysa sayarak, basamaklardan oluşuyorsa basamak basamak; O(n log n) sınırının altına inmenin yolu.

## Senaryo

Ege, 5 milyon kişilik bir listeyi yaşa göre sıralayacak. Hazır sıralama fonksiyonu işini görüyor ama rapor saatte yüzlerce kez çalışıyor ve her seferinde yaklaşık 110 milyon karşılaştırma yapıyor.

Ege listeye bakınca bir şey fark ediyor: 5 milyon kişi var ama yalnızca **121 farklı yaş** var, 0'dan 120'ye. İki kişiyi karşılaştırmaya ne gerek var? Her yaştan kaç kişi olduğunu saymak yeter.

## Counting sort

Değerler 0 ile k arasındaysa:

1. Her değerden kaç tane olduğunu say.
2. Küçükten büyüğe, her değeri sayısı kadar yaz.

`[3, 1, 3, 0, 1, 3]` için:

| Değer | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| Sayı | 1 | 2 | 0 | 3 |

Sonuç: `0, 1, 1, 3, 3, 3`. O(n + k). Ege'nin listesinde 110 milyon karşılaştırma yerine 5 milyon sayma.

k büyükse fayda kalmaz: 6 elemanlı bir listede değerler 1 milyara kadar çıkıyorsa 1 milyar sayaç gerekir.

## Neden O(n log n) bir sınır?

Karşılaştırarak sıralayan her yöntem, n elemanın n! farklı sırasını "küçük mü, büyük mü?" sorularıyla ayırt etmek zorundadır. Her soru ihtimalleri en fazla ikiye böler, bu da en az log₂(n!) ≈ n log n soru demektir.

Counting sort bu sınırı **aşmaz**, sınırın dışında kalır: hiç karşılaştırma yapmaz, değerin kendisini index olarak kullanır.

## Radix sort: basamak basamak

Değerler büyükse her basamağı ayrı ayrı sırala, **en sağdakinden** başla:

| Başlangıç | 170 | 45 | 75 | 90 | 802 | 24 | 2 | 66 |
|---|---|---|---|---|---|---|---|---|
| birler | 170 | 90 | 802 | 2 | 24 | 45 | 75 | 66 |
| onlar | 802 | 2 | 24 | 45 | 66 | 170 | 75 | 90 |
| yüzler | 2 | 24 | 45 | 66 | 75 | 90 | 170 | 802 |

Her tur yalnızca 10 kovalı bir counting sort'tur. d basamak için O(d · (n + 10)).

## Her şey stability'ye dayanır

Bir sıralama **stable** ise eşit elemanların önceki sırası bozulmaz.

Onlar basamağında 170 ile 75 eşittir: ikisinde de 7. Birler turundan sonra 170 önceydi ve önce kaldı. Yüzler turunda yerini bulacak. Turlardan biri önceki sırayı bozsaydı, o ana kadarki bütün iş boşa giderdi.

## Bucket sort

Değerler bir aralığa **eşit dağılmışsa** aralığı n kovaya böl, her elemanı kovasına koy, kovaları ayrı ayrı sırala ve birleştir. Dağılım düzgünse ortalama O(n). Hepsi aynı kovaya düşerse hiçbir kazancı yoktur.

## Günlük işte: iki ölçüte göre sıralamak

Mülakatta en çok gereken, sıralamayı baştan yazmak değil **neye göre** sıralanacağını söylemektir. "Puana göre büyükten küçüğe, eşitse ada göre" iki satırlık bir karşılaştırmadır: önce puanlara bak, farklıysa karar ver; aynıysa adlara bak.

| Ad | Puan |
|---|---|
| Can | 90 |
| Ada | 85 |
| Ece | 85 |

## Hangisi?

| Durum | Seç |
|---|---|
| Genel amaçlı | dilin hazır sıralaması |
| Küçük aralıkta tam sayılar (yaş, not, harf) | counting sort |
| Çok sayıda, sabit uzunlukta sayı ya da kod | radix sort |
| Eşit dağılmış ondalıklı sayılar | bucket sort |

## Nerede kullanılır

- Yaş, not, harf gibi az çeşitli değerleri sıralamak.
- Telefon numarası, IP adresi, tarih gibi sabit uzunlukta veriler.
- Harf sıklığına göre sıralama gibi mülakat soruları.

## Artıları

- Uygun veride O(n).
- Stable yazılabilir.
- Adım sayısı verinin sırasından etkilenmez.

## Eksileri

- Yalnızca tam sayıya ya da basamağa çevrilebilen değerlerde çalışır.
- Ek bellek ister.

## Tuzaklar

- Aralığa bakmadan counting sort seçmek. Bir tane 2 milyar değeri, 2 milyar sayaç demektir.
- Radix sort'a en soldaki basamaktan başlamak. Sonraki turlar önceki sırayı bozar.
- Negatif sayıları unutmak. Önce en küçük değeri çıkararak hepsini 0'dan başlat.
- Karşılaştırmada sayıları çıkarmak (`a − b`). C++ ve Java'da büyük değerler taşar; hazır karşılaştırma fonksiyonunu kullan.

## Kendini sına

### `[2, 0, 1, 2, 0]` yalnızca 0, 1 ve 2 içeriyor. Nasıl sıralarsın?

Say: 0'dan 2, 1'den 1, 2'den 2 tane. Yaz: `0, 0, 1, 2, 2`. Tek geçişte yapmak istersen [quick sort](/topics/algo-quick-sort/)'un üçe ayırma yöntemi de çalışır.

### 1 milyon adet 32 bitlik sayıyı 256 kovalı radix sort ile sıralamak kaç tur sürer?

Her turda 8 bit işlenir: 32 / 8 = **4** tur. Her tur 1 milyon elemanı bir kez sayar, bir kez yerleştirir.

### Öğrenciler ada göre sıralı. Puana göre sıralayınca aynı puanlıların ada göre kalmasını nasıl garanti edersin?

Puan sıralamasını **stable** bir yöntemle yaparsın. Python ve Java'da nesnelerin hazır sıralaması stable'dır; Go'da `slices.SortStableFunc`, C++'ta `stable_sort` gerekir. Ya da adı ikinci ölçüt olarak karşılaştırmaya yazarsın.
