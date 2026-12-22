# AVL tree

Kendini dengede tutan [binary search tree](/topics/ds-tree/). Her node'da iki subtree'nin yüksekliği en fazla 1 farklı olabilir; fark büyüyünce tree birkaç pointer değiştirerek (rotation) kendini düzeltir. Arama, ekleme ve silme her zaman O(log n)'dir.

## Senaryo

Kaan'ın otel rezervasyon sistemi binary search tree'ye geçtikten sonra aylarca iyi çalıştı. Sonra yeni bir özellik geldi: yılın bütün tarihleri toplu olarak, **sırayla** yükleniyor. O günden sonra aramalar yavaşladı.

Kaan tree'yi çizdirince sebebi gördü: 1 Ocak'ın sağında 2 Ocak, onun sağında 3 Ocak… 365 node'luk dümdüz bir zincir. Tree, tree olmaktan çıkıp [linked list](/topics/ds-linked-list/)'e dönmüş.

Girdinin sırasını kontrol edemiyor. O hâlde tree, hangi sırayla gelirse gelsin kendini düzeltmeli.

## Denge kuralı

Her node için **balance factor** (denge katsayısı) hesaplanır:

```
balance = yükseklik(sol) − yükseklik(sağ)
```

AVL kuralı: her node'da balance −1, 0 ya da +1 olmalı. Kural, n node'lu tree'nin yüksekliğini en fazla yaklaşık 1,44 × log₂ n ile sınırlar. 1 milyon kayıtta en fazla 28 adım.

## Rotation: sırayı bozmadan şekli değiştirmek

```
      30                20
     /                 /  \
   20        →       10    30
  /
10
```

30'un sol tarafı ağır bastı. 20 yukarı çıktı, 30 onun sağına indi. Inorder sırası öncesinde de sonrasında da **10, 20, 30**: arama kuralı bozulmadı, yalnızca yükseklik azaldı. Rotation birkaç pointer değişikliğidir: O(1).

20'nin bir sağ child'ı olsaydı (örneğin 25), rotation sonrası 30'un **sol** child'ı olurdu. 25, 20'den büyük ve 30'dan küçük olduğu için tek doğru yer orasıdır.

## Dört durum

Dengesi bozulan node'a göre, yeni eleman nereye eklendi?

| Durum | Şekil | Çözüm |
|---|---|---|
| Sol-Sol | sol child'ın soluna | node'u sağa döndür |
| Sağ-Sağ | sağ child'ın sağına | node'u sola döndür |
| Sol-Sağ | sol child'ın sağına | önce sol child'ı sola, sonra node'u sağa döndür |
| Sağ-Sol | sağ child'ın soluna | önce sağ child'ı sağa, sonra node'u sola döndür |

Son iki durum "zikzak"tır. Tek rotation zikzağı yalnızca ters yöne çevirir; önce düz hâle getirip sonra döndürmek gerekir.

## Adım adım: 10, 20, 30, 40, 50, 25

| Ekleme | Bozulan node | Durum | Sonuç root'u |
|---|---|---|---|
| 10, 20 | yok | | 10 |
| 30 | 10 (balance −2) | Sağ-Sağ | 20 |
| 40 | yok | | 20 |
| 50 | 30 (balance −2) | Sağ-Sağ | 20 (30'un yerine 40 geçer) |
| 25 | 20 (balance −2) | Sağ-Sol | 30 |

Son tree:

```
       30
     /    \
   20      40
  /  \       \
10   25       50
```

Aynı değerler sıradan BST'ye eklenseydi yükseklik 5 olurdu; burada **3**.

## Ekleme ve silme

Ekleme sıradan BST eklemesidir. Fark, recursion geri dönerken her node'da yüksekliğin güncellenmesi ve dengenin kontrol edilmesidir. Eklemede en fazla **bir** düzeltme (tek ya da çift rotation) yeter. Silmede ise düzeltme bir üst seviyede yeni bir bozulma yaratabilir; root'a kadar O(log n) rotation gerekebilir.

## AVL mi, red-black mi?

Red-black tree daha gevşek bir denge kuralı kullanır: biraz daha yüksek olabilir ama eklemede ve silmede daha az rotation yapar. Bu yüzden genel amaçlı kütüphaneler (Java `TreeMap`, C++ `std::map`) çoğunlukla red-black seçer. Aramanın yazmadan çok daha sık olduğu yerde AVL'nin daha sıkı dengesi avantajlıdır.

## Nerede kullanılır

- Okuması yazmasından çok olan, bellekte duran sıralı dictionary'ler.
- Sıra sorgularının en kötü durumda bile hızlı olması gereken sistemler.
- Balanced tree fikrini öğrenmek için: rotation, red-black ve diğer balanced tree'lerin de temelidir.

## Artıları

- Arama, ekleme ve silme en kötü durumda bile O(log n).
- Red-black tree'den daha sıkı dengeli; aramalar biraz daha kısa.
- Girdinin geliş sırasından etkilenmez.

## Eksileri

- Her node'da yükseklik tutulur.
- Ekleme ve silmede rotation maliyeti ve kod karmaşıklığı.
- Diskte duran veri için uygun değil; orada [B-Tree](/topics/ds-b-tree/) kullanılır.

## Tuzaklar

- Rotation'dan sonra yükseklikleri yanlış sırayla güncellemek. Önce aşağı inen node, sonra yukarı çıkan node güncellenir; çünkü üsttekinin yüksekliği alttakine bağlıdır.
- Zikzak durumda tek rotation yapmak. Tree dengesiz kalır, yalnızca yönü değişir.
- Rotation yeni bir subtree root'u döndürür; bu root'u parent'a bağlamayı unutmak tree'nin bir parçasını kaybettirir.
- Dengeyi her seferinde bütün tree'yi gezip hesaplamak. Yükseklik node'da saklanmalıdır, yoksa her ekleme O(n) olur.

## Kendini sına

### 30, 10, 20 sırasıyla eklenirse hangi durum oluşur ve root ne olur?

30'un solunda 10, 10'un sağında 20: **Sol-Sağ** (zikzak). Önce 10 sola döndürülür (30'un solu 20 olur), sonra 30 sağa döndürülür. Yeni root **20**, child'ları 10 ve 30.

### Rotation neden arama kuralını bozmaz?

Rotation, node'ların soldan sağa (inorder) sırasını değiştirmez; yalnızca kimin kimin üstünde durduğunu değiştirir. Arada kalan subtree, değerlerinin iki node arasında olduğu tek yere taşınır. Sıra korunduğu için "sol küçük, sağ büyük" kuralı da korunur.

### 1 milyon kaydı sıralı eklersen BST ve AVL'de bir arama en fazla kaç adım sürer?

BST bir zincir olur: en fazla **1.000.000** adım. AVL'de yükseklik en fazla 1,44 × 20 ≈ **28** adımdır.
