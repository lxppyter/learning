# Meet in the middle

Bütün seçimleri denemek fazla uzun sürüyorsa listeyi **ikiye bölmek**, iki yarıyı ayrı ayrı denemek ve sonuçları ortada birleştirmek. 2⁴⁰ yerine yaklaşık 2 · 2²⁰.

## Senaryo

Nazlı'nın taşınabilir bir diski ve 40 proje dosyası var. Diski **olabildiğince dolu** kullanmak istiyor: hangi dosyaları seçerse toplam, kapasiteyi aşmadan en büyük olur?

- Bütün seçimleri denemek: 2⁴⁰, yaklaşık **1,1 trilyon** ihtimal.
- [Knapsack](/topics/algo-dp-knapsack/) tablosu: boyutlar byte cinsinden, kapasite trilyonlarca. Tablo hiçbir belleğe sığmaz.

40 çok, ama 20 az: 2²⁰ yaklaşık 1 milyon.

## Fikir: iki yarıyı ayrı dene

Dosyalar `[8, 15, 21, 34]`, kapasite 50 olsun. İkiye böl ve her yarının bütün toplamlarını çıkar:

```
sol  [8, 15]  → 0, 8, 15, 23
sağ  [21, 34] → 0, 21, 34, 55
```

Her seçim, soldan bir toplam ile sağdan bir toplamın birleşimidir. Soldaki her toplam için sağdan **sığan en büyüğünü** bul:

| Sol | Kalan yer | Sağdan en iyi | Toplam |
|---|---|---|---|
| 0 | 50 | 34 | 34 |
| 8 | 42 | 34 | 42 |
| 15 | 35 | 34 | **49** |
| 23 | 27 | 21 | 44 |

Cevap 49: 15 ve 34.

## Birleştirmek neden ucuz?

İki listeyi her çiftiyle denersek yine 2⁴⁰'a döneriz. Kazanç, sağ tarafı **aranabilir** hâle getirmekten gelir:

- **En yakın toplam:** ikisini de sırala. Sol büyüdükçe kalan yer azalır, sağdaki seçim yalnızca geri gider: [two pointers](/topics/pattern-two-pointers/).
- **Tam eşit toplam:** sağdaki toplamları [hash table](/topics/ds-hashmap/)'a say, sol için `hedef − sol` değerine bak.

| | Adım | 40 eleman |
|---|---|---|
| Hepsini denemek | 2ⁿ | 1,1 trilyon |
| Meet in the middle | 2^(n/2) · n | yaklaşık 40 milyon |

## Aynı fikir, başka yerde

En kısa yol aranırken aramayı hem başlangıçtan hem hedeften başlatmak da budur (bidirectional BFS). Her adımda 10 yol açılıyorsa 6 adım uzaktaki hedef için 10⁶ yerine iki tarafta 10³'er node gezilir.

## Nerede kullanılır

- Şifreleme saldırıları: iki kez üst üste şifrelemek (double DES) bu yüzden beklenen kadar güç katmaz.
- En kısa yol: iki uçtan birden arama.
- n'nin 30 ile 40 arasında olduğu seçim problemleri.

## Artıları

- Üstel süreyi karekökününe indirir: 2ⁿ yerine 2^(n/2).
- Sayıların büyüklüğünden etkilenmez; knapsack tablosunun çalışmadığı yerde çalışır.
- Negatif sayılarla da aynı kod iş görür.

## Eksileri

- Bellek de 2^(n/2) kadar büyür.
- n yaklaşık 45'i geçince yine yetişmez.
- Yalnızca iki yarı birbirinden bağımsızsa çalışır.

## Tuzaklar

- Boş seçimi unutmak. 0 toplamı iki listede de olmalı; cevap tek yarıdan gelebilir.
- Kapasiteyi aşan durumu tutmak. Sol toplam tek başına sığmıyorsa o ve sonrakiler atlanır.
- Toplamların taşması. 40 büyük sayı 32 bit'e sığmayabilir.
- n ≤ 20 iken kullanmak. Doğrudan bütün seçimleri denemek yeter ve daha basittir.

## Kendini sına

### `[1, 2, 3, 4]` içinde toplamı 5 olan kaç seçim var? İki yarıyla hesapla.

Sol `[1, 2]`: 0, 1, 2, 3. Sağ `[3, 4]`: 0, 3, 4, 7. 1 + 4 ve 2 + 3 tutar: 2 seçim.

### Neden üçe değil de ikiye bölüyoruz?

Üçe bölünce üç liste kalır ve onları birleştirmek için iki listenin çiftlerini gezmek gerekir: 2^(n/3) · 2^(n/3). Bu, 2^(n/2)'den büyüktür.

### n = 100, sayılar 1 ile 1.000 arası. Hangi yöntem?

Knapsack. Toplam en fazla 100.000 olur, tablo küçüktür. Burada 2⁵⁰ hâlâ fazla büyük.
