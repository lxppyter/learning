# Fenwick tree

Prefix toplamlarını ve tek eleman güncellemesini O(log n)'de yapan, tek bir array'den ve birkaç satır koddan oluşan yapı. Binary indexed tree (BIT) de denir. Bütün numarası, sayıların ikilik yazılışındaki **en sağdaki 1**'i kullanmaktır.

## Senaryo

Tolga'nın enerji sistemi [segment tree](/topics/ds-segment-tree/) ile sorunsuz çalışıyor. Şimdi aynı mantık, 64 KB belleği olan bir sayacın içinde çalışacak. Yalnızca toplam gerekiyor; en küçük ya da en büyük sorulmuyor.

Segment tree'nin 2n yuvası ve genel amaçlı kodu bu cihaz için fazla. Tolga yalnızca n + 1 yuva kullanan, güncellemesi ve sorgusu üçer satır olan bir yapı buluyor. İlk bakışta büyü gibi duruyor. Oysa arkasında tek bir gözlem var.

## Her yuva ne kadarından sorumlu?

Index'ler **1'den** başlar. i numaralı yuva, i'de biten ve uzunluğu `lowbit(i)` olan aralığın toplamını tutar. `lowbit(i)`, i'nin ikilik yazılışındaki en sağdaki 1'in değeridir:

| i | ikilik | lowbit | Sorumlu olduğu aralık |
|---|---|---|---|
| 1 | 0001 | 1 | 1 |
| 2 | 0010 | 2 | 1–2 |
| 3 | 0011 | 1 | 3 |
| 4 | 0100 | 4 | 1–4 |
| 5 | 0101 | 1 | 5 |
| 6 | 0110 | 2 | 5–6 |
| 7 | 0111 | 1 | 7 |
| 8 | 1000 | 8 | 1–8 |

`lowbit(i) = i & -i`. Negatif sayılar bütün bitlerin tersi artı 1 olarak saklandığı için, i ile −i'nin ortak tek 1 biti en sağdakidir.

## Prefix toplamı: en sağdaki 1'i sil

İlk 7 elemanın toplamı:

| Adım | i | ikilik | Eklenen aralık |
|---|---|---|---|
| 1 | 7 | 0111 | 7 |
| 2 | 6 | 0110 | 5–6 |
| 3 | 4 | 0100 | 1–4 |
| dur | 0 | 0000 | |

Her adımda `i -= lowbit(i)`. Sayının ikilik yazılışında kaç tane 1 varsa o kadar adım: en fazla log₂ n.

l ile r arasındaki toplam iki prefix'in farkıdır: `prefix(r) − prefix(l − 1)`.

## Güncelleme: en sağdaki 1'i ekle

5 numaralı elemana bir şey eklersek, onu kapsayan **her** yuva güncellenmeli: 5 → 6 → 8 → … Her adımda `i += lowbit(i)`. Tabloya bak: 5'i kapsayan yuvalar gerçekten 5, 6 ve 8.

Güncelleme bir **fark** ekler (`add(i, delta)`). Elemanı yeni bir değere eşitlemek istiyorsan farkı kendin hesaplarsın: `yeni − eski`.

## Segment tree ile karşılaştırma

| | Fenwick tree | Segment tree |
|---|---|---|
| Bellek | n + 1 | 2n ile 4n arası |
| Kod | çok kısa | daha uzun |
| Toplam | evet | evet |
| En küçük, en büyük aralık sorgusu | doğrudan hayır | evet |
| Aralık güncellemesi | iki ağaçla mümkün | lazy propagation ile |

Fenwick tree aralık cevabını **çıkararak** bulur. Bu yüzden tersi olan işlemler (toplam, XOR) için uygundur.

## Nerede kullanılır

- Güncellenen verilerde prefix ve aralık toplamı.
- Inversion (ters çift) saymak: "benden önce gelip benden büyük kaç eleman var?"
- Canlı sıklık tabloları ve sıralama: "bu puanın altında kaç oyuncu var?"
- Aritmetik kodlama gibi sıkıştırma yöntemlerinde birikimli sıklıklar.

## Artıları

- Yalnızca n + 1 yuva bellek.
- Güncelleme ve sorgu birkaç satır; sabit katsayısı küçük, pratikte çok hızlı.
- O(n)'de kurulabilir.

## Eksileri

- Yalnızca tersi olan işlemlerle aralık sorgusu yapar; en küçük ve en büyük için segment tree gerekir.
- Çalışma mantığı ilk bakışta anlaşılmaz.
- Eleman sayısı baştan sabittir.

## Tuzaklar

- 0 numaralı index'i kullanmak. `lowbit(0) = 0` olduğu için güncelleme sonsuz döngüye girer. Dışarıdan gelen 0 tabanlı index'e 1 ekle.
- `add` ile "değer ata"yı karıştırmak. `add(i, 10)` elemanı 10 yapmaz, 10 **artırır**.
- Toplamların taşmasını unutmak. 32 bit tam sayı, 100.000 tane 50.000'lik değerde (5 milyar) taşar.
- Değerleri çok büyük ama sayıca az olan verilerde değeri doğrudan index yapmak. Önce değerleri sıraya göre 1..n'e sıkıştır (coordinate compression).

## Kendini sına

### 12 numaralı yuva hangi aralıktan sorumludur?

12 = 1100, en sağdaki 1'in değeri 4. 12'de biten 4 uzunluklu aralık: **9–12**.

### 13 elemanın prefix toplamı hangi yuvalar okunarak bulunur?

13 = 1101 → 12 = 1100 → 8 = 1000 → 0. Yuvalar **13, 12 ve 8**; aralıkları sırasıyla 13, 9–12 ve 1–8. Üçü birlikte 1–13'ü tam olarak bir kez kaplar.

### `[3, 1, 2]` dizisindeki ters çiftleri Fenwick tree ile nasıl sayarsın?

Soldan sağa gez. Her x için önce "şimdiye kadar eklenenler arasında x'ten büyük kaç tane var?" diye sor, sonra x'i ekle. 3: 0. 1: {3} içinde büyük olan 1 tane. 2: {3, 1} içinde büyük olan 1 tane. Toplam **2** (3–1 ve 3–2). Her adım O(log n), toplam O(n log n).
