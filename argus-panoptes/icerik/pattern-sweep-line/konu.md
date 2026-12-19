# Sweep line

Zamanı (ya da bir ekseni) soldan sağa tarayan hayalî bir çizgi. Her an yerine yalnızca **bir şeyin değiştiği** noktalarda durulur.

## Senaryo

Selin bir müzenin ziyaretçi kayıtlarını inceliyor. Her kayıt bir giriş ve bir çıkış saati. Soru: "İçeride aynı anda en çok kaç kişi vardı ve bu saat kaçta başladı?"

İlk fikri günü dakikalara bölmek ve her dakika için bütün kayıtlara bakmak. 1.440 dakika × 100.000 kayıt, 144 milyon kontrol.

Oysa içerideki sayı yalnızca biri **girince** ya da **çıkınca** değişir. Aradaki dakikalara bakmanın anlamı yok.

## Olaylara çevirmek

Her ziyaret iki olaydır: girişte +1, çıkışta −1. Olayları saate göre sırala, bir sayacı üstünden geçir.

Ziyaretler: 9–12, 10–11, 11–14, 11–12, 13–15

| Saat | Olaylar | İçeride |
|---|---|---|
| 9 | +1 | 1 |
| 10 | +1 | 2 |
| 11 | −1, +1, +1 | **3** |
| 12 | −1, −1 | 1 |
| 13 | +1 | 2 |
| 14 | −1 | 1 |
| 15 | −1 | 0 |

En kalabalık an 11'de başladı, 3 kişi. Maliyet sıralamadan gelir: O(n log n).

## Aynı saatteki olaylar

11'de biri çıkıyor, ikisi giriyor. Hangisi önce?

- Çıkan artık yer kaplamıyorsa (oda, koltuk) önce **çıkışları** işle. 10–11 ve 11–12 için tek oda yeter.
- Bitiş anı da dahilse (takvimde gün aralıkları gibi) önce **girişleri** işle.

Sorunun bütün inceliği çoğu zaman bu satırdadır.

## Değerler küçükse: difference array

Saatler 0 ile n arasındaysa sıralamaya gerek yok. Olayları doğrudan bir array'e yaz, sonra soldan sağa topla:

"0–2 arasına 10, 1–4 arasına 5, 3–5 arasına 2 ekle":

| Index | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| değişim | +10 | +5 | | −10, +2 | | −5 |
| sonuç | 10 | 15 | 15 | 7 | 7 | 2 |

Her aralık yalnızca iki hücreye dokunur: başlangıca ekle, bitişten **bir sonrakine** çıkar. Aralık ne kadar uzun olursa olsun O(1). Bu, [prefix sum](/topics/pattern-prefix-sum/)'ın tersidir.

## Sayaç yetmediğinde

Bazı sorularda çizginin üstünde bir sayı değil, bir **grup** taşınır:

| Soru | Çizginin üstünde tutulan |
|---|---|
| en fazla kaç kişi? | sayaç |
| şehir silueti: her noktadaki en yüksek bina | [heap](/topics/ds-heap/) ya da [ordered set](/topics/ds-ordered-set/) |
| dikdörtgenlerin kapladığı toplam alan | [segment tree](/topics/ds-segment-tree/) |

Çakışan aralıkları tek aralıkta toplamak istiyorsan [merge intervals](/topics/pattern-merge-intervals/) daha kısadır.

## Nerede kullanılır

- Aynı anda açık olan bağlantı, oturum ya da araç sayısı.
- Otel ve uçakta kapasite aşımını bulmak.
- Faturalandırma: aynı anda çalışan en fazla sunucu sayısı.
- Haritalarda ve çizim programlarında kesişen çizgileri bulmak.

## Artıları

- Çift döngüyü O(n log n)'e indirir.
- Zaman aralığının uzunluğu önemli değildir; yalnızca olay sayısı önemlidir.
- Aynı kalıp sayım, kapasite ve geometri sorularında işe yarar.

## Eksileri

- Bütün olaylar önceden bilinmelidir.
- Aynı andaki olayların sırası dikkat ister.
- Çizginin üstünde grup taşınıyorsa ek bir veri yapısı gerekir.

## Tuzaklar

- Aynı saatteki giriş ve çıkışı yanlış sıralamak. Cevap bir fazla çıkar.
- Difference array'de bitişin kendisinden çıkarmak. Son hücre aralığın dışında kalır; `bitiş + 1` olmalı.
- Array'i n boyunda açmak. `bitiş + 1` n'ye eşit olabilir; n + 1 hücre aç.

## Kendini sına

### Müze örneğinde saat 11'de önce girişler işlenseydi en yüksek kaç çıkardı?

Dört. 10–11 ziyareti daha çıkmadan iki kişi girer: 2 + 2 = 4. Bitiş anı da dahil sayılsaydı doğru cevap bu olurdu.

### 1 milyon elemanlı bir array'e 1.000 kez "şu aralığa x ekle" deniyor. Difference array kaç işlem yapar?

Her ekleme 2 işlem: 2.000. Sonunda tek geçiş: 1 milyon. Düz yöntem, aralıklar uzunsa 1 milyar işlem yapabilirdi.

### Ekleme ile okuma iç içe geliyorsa difference array yeter mi?

Yetmez. Her okumada baştan toplamak O(n) sürer. Değişimleri bir [Fenwick tree](/topics/ds-fenwick-tree/)'de tutarsan ikisi de O(log n) olur.
