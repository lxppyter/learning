# Minimax

İki kişilik oyunlarda en iyi hamleyi bulmak: sıra sendeyken **en yüksek**, rakipteyken **en düşük** sonucu seç. Rakibin hata yapmayacağını varsayar.

## Senaryo

Tolga XOX (tic-tac-toe) oynayan bir bot yazıyor. İlk sürümü basit: kazandıran hamle varsa oyna, yoksa rastgele bir yere koy. Bot sürekli yeniliyor, çünkü **rakibin cevabını** hiç düşünmüyor.

Sıra X'te:

```
 X | O | X
 O | O | 5
 6 | X | 8
```

5, 6 ve 8 boş. Hangisi doğru?

## Fikir: rakibin yerine de düşün

Her hamle için sor: "Ben bunu oynarsam rakibim en iyi ne yapar?" Oyunun sonuna X'in gözünden puan ver: kazanç **1**, beraberlik **0**, kayıp **−1**.

| X'in hamlesi | O'nun cevabı | Sonuç | Bu hamlenin değeri |
|---|---|---|---|
| 6 | 5 (3-4-5 tamam) | −1 | **−1** |
| 8 | 5 (3-4-5 tamam) | −1 | **−1** |
| 5 | 6, sonra X 8 ile kazanır | 1 | |
| 5 | 8, sonra X 6'ya oynar | 0 | **0** |

X 5'i oynayınca O, kendisi için en iyisini yani 0'ı seçer. X de üç değerin en büyüğünü: **5**.

Bir seviye en küçüğü, bir seviye en büyüğü seçer. Adı buradan gelir.

## Kodda tek kural

Benim kazancım rakibin kaybıdır. Bu yüzden iki ayrı fonksiyon yerine tek bir fonksiyon yazıp her seviyede **işareti değiştirmek** yeter:

```
değer(ben) = en büyük( −değer(rakip) )
```

Bu yazıma negamax denir. Yapısı [backtracking](/topics/pattern-backtracking/) ile aynıdır: oyna, devam et, geri al.

## Alpha-beta: işe yaramayan dalı kesmek

Bir hamlenin 0 getirdiğini biliyorsun. İkinci hamleyi incelerken rakibin ilk cevabı −1 çıktı. Kalan cevaplara bakmana gerek yok: rakip en azından −1'i seçecek ve bu hamle 0'dan iyi **olamaz**.

- **alpha:** şimdiye kadar garantilediğim en iyi sonuç
- **beta:** rakibin izin vereceği en iyi sonuç
- `alpha >= beta` olunca dur.

Sonuç değişmez, yalnızca iş azalır. XOX'ta boş tahtadan bakılan durum sayısı 549.946'dan 16.811'e iner.

## Aynı durum tekrar tekrar geliyorsa

Masada n taş var, sırayla 1, 2 ya da 3 taş alınıyor, son taşı alan kazanıyor. Burada oyunun durumu tek bir sayıdır: kalan taş.

Bir durum, rakibi **kaybeden** bir duruma sokabiliyorsan kazançtır:

| Kalan taş | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|---|
| Sıradaki kazanır mı? | hayır | evet | evet | evet | **hayır** | evet | evet | evet | **hayır** |

Bu tablo [dynamic programming](/topics/algo-dp-climbing-stairs/)'tir. 4'ün katları kaybettirir: rakip ne alırsa al, toplamı 4'e tamamla.

## Nerede kullanılır

- Satranç ve dama motorlarının temelinde (derinlik sınırı ve tahmini puanla birlikte).
- Mülakatlardaki "ikisi de en iyi oynarsa kim kazanır?" soruları.
- Karşı tarafın en kötü hamlesine hazırlanılan güvenlik ve planlama problemleri.

## Artıları

- Küçük oyunlarda kusursuz oynar.
- Kod kısadır, her oyuna uyar: hamleler ve bitiş durumu yeter.
- Alpha-beta sonucu değiştirmeden büyük hız kazandırır.

## Eksileri

- Süre, hamle sayısıyla üstel büyür. Satrancın sonuna kadar bakmak imkânsızdır.
- Derinlik sınırı konursa iyi bir tahmin fonksiyonu gerekir.
- Rakibin hatalarından yararlanmaya çalışmaz, hep en iyisini bekler.

## Tuzaklar

- Puanı hep aynı oyuncunun gözünden sanmak. Negamax'ta değer, **sırası gelen** oyuncuya göredir.
- Hamleyi geri almayı unutmak. Tahta bozulur, sonraki dallar yanlış çıkar.
- Alpha ve beta'yı yalnızca eksiyle çevirmek. Yerleri de değişir: `(−beta, −alpha)`.
- "En çok puanı alan" ile "en çok farkı açan"ı karıştırmak. Toplam puan sabitse farkı hesaplamak daha kolaydır.

## Kendini sına

### 21 taşlı oyunda (1, 2 ya da 3 alınıyor) ilk oyuncu kazanır mı? Kaç taş almalı?

Evet. 21, 4'ün katı değil. 1 taş alıp rakibi 20'de bırakır.

### Bot kazanacağı kesinken bazen oyunu uzatıyor. Neden, nasıl düzeltirsin?

Hemen kazanmakla üç hamle sonra kazanmak aynı puanı alıyor. Kalan boş kare sayısını puana ekle; erken kazanç daha değerli olur.

### Alpha-beta'da hamlelerin sırası önemli mi?

Sonuç için değil, hız için evet. İyi hamle önce denenirse daha çok dal kesilir.
