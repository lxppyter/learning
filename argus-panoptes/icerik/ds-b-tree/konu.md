# B-Tree

Her node'unda tek değil, yüzlerce anahtar tutan dengeli arama ağacı. Ağaç çok geniş ve çok alçak olduğu için milyonlarca kayda üç dört node okuyarak ulaşılır. Veritabanlarının ve dosya sistemlerinin standart index yapısıdır.

## Senaryo

Gizem bir e-ticaret veritabanında 100 milyon siparişi diskte tutuyor. Sipariş numarasına göre arama için [AVL tree](/topics/ds-avl-tree/) düşünüyor: log₂ 100.000.000 ≈ 27 adım. Kulağa harika geliyor.

Sonra hesabı disk için yapıyor. Her adım diskte **başka bir yere** gitmek demek. SSD'de rastgele bir okuma yaklaşık 0,1 ms, sabit diskte 10 ms. Sabit diskte 27 adım, tek bir sipariş için çeyrek saniye eder.

Üstelik disk tek bir anahtar okumaz; en az bir **sayfa** (page, genellikle 4–16 KB) okur. AVL tree bu 8 KB'ın yalnızca birkaç baytını kullanır. Gizem'in fikri: madem 8 KB okuyorum, o 8 KB'ı anahtarla doldurayım.

## Geniş node, alçak ağaç

Bir node'da 500 anahtar olsun. 501 çocuğu olur:

| Seviye | Yaklaşık kapasite |
|---|---|
| 1 (kök) | 500 |
| 2 | 250 bin |
| 3 | 125 milyon |

100 milyon sipariş **3 seviyeye** sığar. Kök ve ikinci seviye çoğu zaman bellekte kaldığı için, arama başına disk okuması genellikle **bir**dir.

Node'un içinde anahtarlar sıralıdır; doğru çocuk [binary search](/topics/algo-binary-search/) ile bulunur. Bu iş bellekte yapılır ve disk okumasının yanında ihmal edilebilir.

## Kurallar

Minimum derece `t` olan bir B-Tree'de:

- Kök dışındaki her node'da en az `t − 1`, en fazla `2t − 1` anahtar vardır.
- k anahtarlı bir iç node'un tam `k + 1` çocuğu vardır.
- Bütün yapraklar **aynı derinliktedir**.

Örnek, t = 2 (her node'da 1 ile 3 anahtar):

```
            [10 | 20]
          /     |      \
   [3 | 7]   [12 | 15]   [25 | 30 | 40]
```

10'dan küçükler solda, 10 ile 20 arası ortada, 20'den büyükler sağda.

## Ekleme: dolan node ikiye bölünür

Yeni anahtar her zaman bir **yaprağa** eklenir. Yaprak doluysa önce bölünür: ortadaki anahtar ebeveyne çıkar, kalanlar iki node olur.

Yukarıdaki ağaca 35 ekleyelim. Sağdaki yaprak dolu:

```
            [10 | 20 | 30]
          /     |     |     \
   [3 | 7]  [12 | 15] [25]  [35 | 40]
```

30 yukarı çıktı, 25 ve 40 ayrıldı, 35 yerine girdi.

Kök dolduğunda kök de bölünür ve üstüne yeni bir kök gelir. B-Tree yalnızca **kökten** uzar; bütün yaprakların aynı derinlikte kalmasının sebebi budur. [AVL tree](/topics/ds-avl-tree/)'deki gibi rotation'a gerek yoktur.

Bu dersteki kod, inerken yolda gördüğü her dolu node'u önceden böler. Böylece yaprağa vardığında yukarı geri dönmek gerekmez.

## B-Tree ve B+Tree

Veritabanlarının çoğu **B+Tree** kullanır. Farkı: asıl kayıtlar yalnızca yapraklardadır, iç node'lar sadece yol gösterir ve yapraklar birbirine bağlıdır. İki kazancı var: iç node'lara daha çok anahtar sığar ve aralık sorgusu ("1–7 Mart siparişleri") ilk yaprağı bulduktan sonra sağa yürümekten ibaret olur.

PostgreSQL'in "btree" dediği index ve MySQL InnoDB'nin tabloları bu ailedendir.

## Nerede kullanılır

- İlişkisel veritabanlarının index'leri: PostgreSQL, MySQL, SQLite.
- Dosya sistemleri: NTFS, APFS, Btrfs.
- Bellekte bile: Rust'ın `BTreeMap`'i. Anahtarları yan yana tuttuğu için cache dostudur.

## Artıları

- Çok az disk okumasıyla arama, ekleme ve silme O(log n).
- Her zaman dengeli; bütün yapraklar aynı derinlikte.
- Sıralı gezinme ve aralık sorgusu desteklenir.

## Eksileri

- Ekleme ve silme kodu uzun (özellikle silmede node birleştirme).
- Node'lar ortalamada tam dolu değildir; bir miktar yer boş durur.
- Rastgele yerlere yazmak çok sayıda sayfayı değiştirir; yazma ağırlıklı sistemler LSM-Tree tercih edebilir.

## Tuzaklar

- B-Tree'deki B'yi "binary" sanmak. B-Tree ikili değildir; bir node'un yüzlerce çocuğu olabilir.
- Veritabanında her sütuna index eklemek. Her index ayrı bir B-Tree'dir; her yazma hepsini günceller.
- `LIKE '%kelime'` aramasında index'in işe yarayacağını sanmak. Sıralı anahtarlarda baştan eşleşme aranabilir, sondan eşleşme aranamaz.
- Bölünme sırasında ortadaki anahtarı hem ebeveynde hem yaprakta bırakmak. B-Tree'de yukarı **taşınır**; yaprakta kopyası kalan B+Tree'dir.

## Kendini sına

### Her node'unda 200 anahtar olan bir B-Tree'nin 3 seviyesine yaklaşık kaç anahtar sığar?

Kök 200 anahtar ve 201 çocuk. İkinci seviye 201 × 200 ≈ 40 bin. Üçüncü seviye 201 × 201 × 200 ≈ 8 milyon. Toplam yaklaşık **8 milyon**.

### Neden bellekte duran küçük bir sözlük için B-Tree'nin üstünlüğü azalır?

B-Tree'nin asıl kazancı pahalı disk okumalarını azaltmaktır. Bellekte bir adım 100 ns civarındadır ve fark küçülür. Yine de yan yana duran anahtarlar sayesinde cache'i iyi kullandığından bellekte de çoğu zaman ikili ağaçlardan hızlıdır; Rust'ın `BTreeMap` seçimi bu yüzdendir.

### B-Tree'nin yüksekliği ne zaman artar?

Yalnızca **kök** bölündüğünde. Yaprak bölünmeleri bir anahtarı yukarı iter; bu itiş köke kadar zincirlenir ve kök de doluysa bölünüp üstüne yeni bir kök oluşur. Bütün yapraklar aynı anda bir seviye derinleşir.
