# Sliding window

Yan yana duran elemanlardan oluşan bir aralığı (window) array boyunca kaydırmak; her kaydırmada baştan hesaplamak yerine yalnızca **gireni ekleyip çıkanı çıkarmak**. O(n · k) yerine O(n).

## Senaryo

Aslı bir koşu uygulamasında "son 7 günün en yoğun haftası hangisiydi?" özelliğini yazıyor. Elinde 10 yıllık günlük adım sayıları var. Kodu her gün için o günden başlayan 7 günü baştan topluyor.

Çıktıya bakarken fark ediyor: Pazartesi–Pazar toplamından Salı–Pazartesi toplamına geçerken 6 gün **aynı**. Değişen yalnızca iki sayı var: çıkan eski Pazartesi ve giren yeni Pazartesi.

7 günde kazanç küçük. "Son 365 gün" istendiğinde 365 toplama yerine 2 işlem yapmak fark yaratıyor.

## Sabit boyutlu window

`[2, 1, 5, 1, 3, 2]`, boyu 3 olan en büyük toplam:

| Window | İşlem | Toplam | En iyi |
|---|---|---|---|
| [2, 1, 5] | 2 + 1 + 5 | 8 | 8 |
| [1, 5, 1] | 8 + 1 − 2 | 7 | 8 |
| [5, 1, 3] | 7 + 3 − 1 | 9 | **9** |
| [1, 3, 2] | 9 + 2 − 5 | 6 | 9 |

## Değişken boyutlu window

"Tekrar eden harf içermeyen en uzun parça" gibi sorularda boy belli değildir. Kural şöyle olur:

1. Sağ ucu bir ilerlet, yeni elemanı window'a al.
2. Window kuralı bozulduysa, düzelene kadar **sol** ucu ilerlet.
3. Window geçerliyken en iyi sonucu güncelle.

`abcab` için:

| Sağ | Window | Kural bozuldu mu? | En iyi |
|---|---|---|---|
| a | a | | 1 |
| b | ab | | 2 |
| c | abc | | 3 |
| a | abca → bca | iki a var, soldan a çıktı | 3 |
| b | bcab → cab | iki b var, soldan b çıktı | 3 |

## İç içe döngü var ama O(n)

Sol uç, içerideki bir `while` ile ilerler; O(n²) gibi görünür. Ama sol uç da hiç geri gitmez. Her eleman window'a **bir kez girer, en fazla bir kez çıkar**: toplam 2n adım, O(n).

## Ne zaman çalışır?

Şart şu: window'u büyütmek ve küçültmek, kuralı **tek yönde** etkilemeli. "Toplam en fazla 10" kuralı pozitif sayılarda böyledir: büyütmek toplamı artırır, küçültmek azaltır.

Negatif sayılar varsa bu bozulur; window'u küçültmek toplamı artırabilir. O zaman [prefix sum](/topics/pattern-prefix-sum/) ve hash table gerekir.

| Soru | Window'da tutulan |
|---|---|
| Boyu k olan en büyük toplam | toplam |
| Tekrarsız en uzun parça | harflerin son görüldüğü yer |
| Toplamı en az S olan en kısa parça | toplam |
| Bir kelimenin bütün harflerini içeren en kısa parça | harf sayıları |
| Window'daki en büyük değer | azalan sırada bir queue ([monotonic queue](/topics/pattern-monotonic-queue/)) |

## Nerede kullanılır

- Hareketli ortalama: borsa, sensör, sunucu latency'si grafikleri.
- Rate limiting: "son 60 saniyede en fazla 100 istek".
- TCP'nin akış kontrolü: gönderilmiş ama onaylanmamış verinin window'u.
- Log'larda kısa sürede yoğunlaşan hataları bulmak.

## Artıları

- O(n · k) ya da O(n²) işi O(n)'e indirir.
- Akan veriyle çalışır; yalnızca window'dakileri bilmek yeterlidir.
- Aynı iskelet onlarca soruda kullanılır.

## Eksileri

- Yalnızca **yan yana** elemanlarla ilgili sorularda çalışır.
- Kuralın tek yönlü olması gerekir.
- En büyük ve en küçük gibi geri alınamayan değerler ek yapı ister.

## Tuzaklar

- Negatif sayılarda toplam window'u kullanmak. Geçerli parçalar atlanır.
- Sol ucu `if` ile bir kez ilerletmek. Kural birden çok adımda düzelebilir; `while` gerekir.
- Sonucu yanlış anda güncellemek. En **uzun** aranıyorsa window düzeldikten sonra, en **kısa** aranıyorsa sol ucu ilerletmeden hemen önce.
- Harfin son görüldüğü yere atlarken sol ucu **geriye** götürmek. `abba` örneğinde olur; `max(sol, son + 1)` kullan.

## Kendini sına

### 1.000 elemanlı array'de boyu 100 olan window'lar için düz yöntemle ve kaydırarak kaç işlem yapılır?

901 window var. Düz: 901 × 100 = 90.100 toplama. Kaydırarak: ilk 100 toplama + 900 × 2 = **1.900** işlem.

### `[2, 3, 1, 2, 4, 3]` içinde toplamı en az 7 olan en kısa parça nedir?

Sağ uç ilerlerken toplam 7'yi geçtikçe soldan küçültürüz. [2,3,1,2] = 8 (boy 4), [1,2,4] = 7 (boy 3), [4,3] = 7 (boy **2**). Cevap 2.

### "Toplamı tam 0 olan en uzun parça" sorusunda sliding window neden işe yaramaz?

Toplamı 0 olan bir parça ancak negatif sayılar varsa ilginçtir; o zaman da window'u büyütmenin ya da küçültmenin toplamı hangi yöne götüreceği bilinmez. Prefix toplamı aynı olan iki konum arıyoruz demektir: [prefix sum](/topics/pattern-prefix-sum/) + hash table.
