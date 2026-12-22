# Bitmask DP

"Hangileri kullanıldı?" bilgisini tek bir sayının **bitlerinde** tutan dynamic programming. n en fazla 20 civarındaysa bütün sıraları denemenin hızlı yoludur.

## Senaryo

Ada, Bora ve Can'a üç iş dağıtılacak. Herkes her işi yapabiliyor ama süreleri farklı:

| | İş 0 | İş 1 | İş 2 |
|---|---|---|---|
| Ada | 4 | 1 | 3 |
| Bora | 2 | 0 | 5 |
| Can | 3 | 2 | 2 |

İlk fikir en kısa süreyi kapmak: İş 1'i Bora yapsın (0). Kalan en iyi dağıtım 6 ediyor. Oysa İş 1 Ada'ya, İş 0 Bora'ya, İş 2 Can'a verilince 1 + 2 + 2 = **5**.

Üç kişi için 6 sıra var, hepsi denenir. 15 kişi için 1,3 trilyon sıra var.

## Ne hatırlamak gerekir?

Ada ile Bora'nın işlerini dağıttın, sıra Can'da. Can için önemli olan tek şey **hangi işlerin boş kaldığı**. Kimin hangisini aldığı artık önemli değil.

0 ve 1 numaralı işlerin alındığı iki ayrı yol vardı (Ada 0, Bora 1 ya da tersi). İkisinden yalnızca **ucuz olanı** saklamak yeter.

Alınmış işleri bir sayının bitleriyle yazarız: `011`, 0 ve 1 numaralı işler alındı demek. n iş için 2ⁿ durum vardır.

## Tabloyu doldurmak

`f(mask)`: mask'taki işler dağıtıldığında en düşük toplam. Sıradaki kişi, mask'taki 1'lerin sayısıdır; onu ayrıca saklamaya gerek yok.

| mask | Nasıl gelindi? | f |
|---|---|---|
| 000 | | 0 |
| 001 | Ada 0 | 4 |
| 010 | Ada 1 | 1 |
| 100 | Ada 2 | 3 |
| 011 | 4 + Bora 1 (0) ya da 1 + Bora 0 (2) | 3 |
| 101 | 4 + Bora 2 (5) ya da 3 + Bora 0 (2) | 5 |
| 110 | 1 + Bora 2 (5) ya da 3 + Bora 1 (0) | 3 |
| 111 | 3 + Can 2 (2), 5 + Can 1 (2), 3 + Can 0 (3) | **5** |

Bit eklemek sayıyı hep büyütür. Bu yüzden mask'ları 0'dan yukarı gezmek yeter; gereken her cevap hazırdır.

## Ne kadar kazandık?

| n | Bütün sıralar n! | 2ⁿ · n |
|---|---|---|
| 10 | 3,6 milyon | 10 bin |
| 15 | 1,3 trilyon | 490 bin |
| 20 | 2,4 × 10¹⁸ | 21 milyon |

Hâlâ üstel, ama 20'ye kadar rahat. Soruda **n ≤ 20** görürsen bu konuyu düşün.

## Son durak da önemliyse

Kargocu depodan çıkıp bütün adreslere uğrayacak ve dönecek; en kısa tur hangisi? (Traveling salesman)

Burada yalnızca "nerelere uğradım" yetmez. Sıradaki yolun uzunluğu **şu an nerede olduğuna** bağlı. Durum iki parçadır: `f(mask, son)`. Süre O(2ⁿ · n²).

Bir duruma neyi ekleyeceğini bulmanın yolu hep aynı: gelecekteki maliyet geçmişin hangi bilgisine bağlı?

## Bit işlemleri

| İstenen | Kod |
|---|---|
| i alınmış mı? | `mask >> i & 1` |
| i'yi al | `mask \| 1 << i` |
| kaç tane alındı? | popcount |
| hepsi alındı | `(1 << n) - 1` |
| alt kümelerini gez | `sub = (sub - 1) & mask` |

Ayrıntısı [bit manipulation](/topics/pattern-bit-manipulation/) konusunda.

## Nerede kullanılır

- Az sayıda durakla teslimat rotası.
- Vardiya ve görev dağıtımı.
- Elektronik devrelerde delme sırası gibi küçük sıralama problemleri.

## Artıları

- n! işi 2ⁿ'e indirir ve kesin en iyiyi bulur.
- Durum tek bir sayı; array index'i olarak kullanılır.
- Alınmış, gezilmiş, açık gibi her küme bilgisi bu yolla saklanır.

## Eksileri

- n yaklaşık 20'yi geçince hem süre hem bellek biter.
- `f(mask, son)` için n = 20'de 20 milyon hücre gerekir.
- Kodu ilk bakışta okunmaz; açıklama ister.

## Tuzaklar

- İşlem sırasını unutmak. C++ ve JavaScript'te `mask & 1 == 0`, önce `1 == 0`'ı hesaplar; `(mask & 1) == 0` yaz.
- Ulaşılamayan durumlardan devam etmek. Sonsuz olan hücreleri atla.
- Başlangıcı mask'a koymamak. Turda depo en baştan "gezilmiş"tir: `f(1, 0) = 0`.
- Büyük n'de atama sorusunu bununla çözmek. Onun için O(n³) süren Hungarian algorithm vardır.

## Kendini sına

### `f(mask)` için neden kimin kaçıncı sırada olduğunu ayrıca saklamıyoruz?

Herkese tam bir iş veriliyor. Dağıtılmış iş sayısı, işini almış kişi sayısına eşittir; bu da mask'taki 1'lerin sayısıdır.

### Turda duraklar arası mesafe yöne göre değişiyorsa (tek yönlü yollar) kod bozulur mu?

Hayır. Her adımda `dist[son][sıradaki]` kullanılıyor; tablonun iki yönde aynı olması gerekmez.

### n = 25 için atama sorusunda tablo kaç hücredir?

2²⁵, yaklaşık 33,5 milyon. 4 byte'lık sayılarla 134 MB. Sınırda ama mümkün; tur sorusunda bir de 25 ile çarpılır ve artık sığmaz.
