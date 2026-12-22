# Merge intervals

Başlangıcı ve bitişi olan interval'larla ilgili soruları, interval'ları **başlangıca göre sıralayıp** tek geçişte çözmek. Sıraladıktan sonra her interval'ın yalnızca bir öncekiyle karşılaştırılması yeter. O(n log n).

## Senaryo

İrem ortak takvim özelliğini yazıyor. Bir çalışanın toplantıları şöyle: 9–10, 13–15, 9–11, 14–16. Ekranda **dolu** saatleri göstermek istiyor: 9–11 ve 13–16.

İlk denemesi her toplantıyı diğer hepsiyle karşılaştırmak. Üç toplantı zincirleme çakıştığında işler karışıyor: birleştirdiği blok bir başkasıyla çakışmaya başlıyor ve yeniden karşılaştırması gerekiyor.

Toplantıları başlangıç saatine göre kâğıda dizince karmaşa kayboluyor. Soldan sağa giderken yeni toplantı ya elindeki **son bloğa değer** ya da değmez. Daha öncekilere dönmesi hiç gerekmiyor.

## İki interval ne zaman çakışır?

`a` ile `b`, ancak ve ancak şu olduğunda çakışır:

**a.başlangıç < b.bitiş ve b.başlangıç < a.bitiş**

Olumsuzunu düşünmek daha kolaydır: çakışmamaları için birinin diğerinden **tamamen** önce bitmesi gerekir.

## Adım adım birleştirme

Başlangıca göre sıralı: [9–10], [9–11], [13–15], [14–16].

| Gelen | Son blok | Değiyor mu? | Sonuç |
|---|---|---|---|
| 9–10 | | | [9–10] |
| 9–11 | 9–10 | 9 ≤ 10 evet | [9–**11**] |
| 13–15 | 9–11 | 13 ≤ 11 hayır | [9–11], [13–15] |
| 14–16 | 13–15 | 14 ≤ 15 evet | [9–11], [13–**16**] |

Birleştirirken yeni bitiş, iki bitişin **büyüğüdür**. Gelen interval son bloğun tamamen içinde olabilir: 9–12'nin içinde 10–11 gibi.

## Neden sıralama yeterli?

Sıralı gezerken gelen interval'ın başlangıcı, öncekilerin hepsinden büyük ya da eşittir. Son bloğa değmiyorsa, daha önce kapanmış bloklara da değemez; onlar daha da erken bitti. Bu yüzden geriye bakmaya gerek kalmaz.

## Aynı anda kaç toplantı var?

"Kaç toplantı odası gerekir?" sorusu birleştirme değil **sayma** sorusudur. Her başlangıcı +1, her bitişi −1 olan bir olay say; olayları saate göre gezerken toplamın ulaştığı en büyük değer cevaptır.

| Saat | Olay | Dolu oda |
|---|---|---|
| 9 | iki başlangıç | 2 |
| 10 | bitiş | 1 |
| 11 | bitiş | 0 |
| 13 | başlangıç | 1 |
| 14 | başlangıç | **2** |
| 15 | bitiş | 1 |
| 16 | bitiş | 0 |

Cevap **2**. Aynı saatte hem bitiş hem başlangıç varsa önce **bitişi** işle: 10'da biten toplantının odası, 10'da başlayana verilebilir.

Bu yönteme [sweep line](/topics/pattern-sweep-line/) (süpürme çizgisi) denir. Başlangıç ve bitişleri ayrı ayrı sıralayıp iki index ile gezmek aynı sonucu verir.

## Hangi sıralama?

| Soru | Sıralama |
|---|---|
| Birleştir, araya ekle | **başlangıca** göre |
| En çok sayıda çakışmayan toplantı seç | **bitişe** göre ([greedy](/topics/pattern-greedy/)) |
| Aynı anda kaç tane var? | bütün olayları zamana göre |

## Nerede kullanılır

- Takvimlerde dolu ve boş saatleri göstermek.
- Otel ve araç kiralamada çakışan rezervasyonları bulmak.
- IP adres aralıklarını ve güvenlik duvarı kurallarını sadeleştirmek.
- Kod kapsamı (coverage) raporlarında satır aralıklarını birleştirmek.

## Artıları

- Karmaşık görünen çakışma soruları tek geçişe iner.
- Maliyetin tamamı sıralamadan gelir.
- Birleştirme, ekleme, kesişim ve sayma aynı iskeletle yazılır.

## Eksileri

- Interval'lar sürekli eklenip siliniyorsa her seferinde sıralamak pahalıdır; balanced tree ya da interval tree gerekir.
- Uçların dahil olup olmadığı her projede farklıdır ve baştan netleşmelidir.
- Saat dilimleri ve gün aşan interval'lar ayrıca düşünülmelidir.

## Tuzaklar

- Sıralamayı unutmak. Küçük örnek zaten sıralı olduğu için testlerde fark edilmez.
- Yeni bitişi doğrudan gelenin bitişi yapmak. İçteki interval bloğu kısaltır; `max` kullan.
- Uç uca değen interval'lara karar vermemek. 9–10 ile 10–11 birleşsin mi? Dolu saatlerde evet, "çakışma var mı?" sorusunda genellikle hayır.
- Girdideki nesneleri değiştirmek. Birleştirirken ilk interval'ı yerinde uzatmak çağıranın verisini bozar.

## Kendini sına

### [1–4], [2–3], [5–7], [6–8], [8–9] interval'larını birleştir.

1–4 içine 2–3 girer. 5–7 ile 6–8 birleşir: 5–8. 8–9 buna uç uca değer: 5–9. Sonuç **[1–4], [5–9]**.

### Sıralı ve çakışmayan bir listeye yeni bir interval eklemek için yeniden sıralamak gerekir mi?

Hayır, O(n) yeter. Yeniden önce bitenleri olduğu gibi al, yeniye değenleri onunla birleştir, sonra başlayanları olduğu gibi ekle.

### İki kişinin dolu saatleri ayrı ayrı sıralı ve birleştirilmiş. İkisinin de boş olduğu zamanları nasıl bulursun?

İki listeyi tek listede birleştirip aynı algoritmayı çalıştırırım; blokların **arasındaki boşluklar** ortak boş zamandır. Listeler zaten sıralı olduğu için iki index ile O(n + m)'de birleştirilebilir.
