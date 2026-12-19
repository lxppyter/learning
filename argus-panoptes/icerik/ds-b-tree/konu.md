# B-Tree

Her node'unda tek değil, yüzlerce key tutan balanced search tree. Tree çok geniş ve çok alçak olduğu için milyonlarca kayda üç dört node okuyarak ulaşılır. Veritabanlarının ve dosya sistemlerinin standart index yapısıdır.

## Senaryo

Gizem bir e-ticaret veritabanında 100 milyon siparişi diskte tutuyor. Sipariş numarasına göre arama için [AVL tree](/topics/ds-avl-tree/) düşünüyor: log₂ 100.000.000 ≈ 27 adım. Kulağa harika geliyor.

Sonra hesabı disk için yapıyor. Her adım diskte **başka bir yere** gitmek demek. SSD'de rastgele bir okuma yaklaşık 0,1 ms, sabit diskte 10 ms. Sabit diskte 27 adım, tek bir sipariş için çeyrek saniye eder.

Üstelik disk tek bir key okumaz; en az bir **sayfa** (page, genellikle 4–16 KB) okur. AVL tree bu 8 KB'ın yalnızca birkaç baytını kullanır. Gizem'in fikri: madem 8 KB okuyorum, o 8 KB'ı key'le doldurayım.

## Geniş node, alçak tree

Bir node'da 500 key olsun. 501 child'ı olur:

| Seviye | Yaklaşık kapasite |
|---|---|
| 1 (root) | 500 |
| 2 | 250 bin |
| 3 | 125 milyon |

100 milyon sipariş **3 seviyeye** sığar. Root ve ikinci seviye çoğu zaman bellekte kaldığı için, arama başına disk okuması genellikle **bir**dir.

Node'un içinde key'ler sıralıdır; doğru child [binary search](/topics/algo-binary-search/) ile bulunur. Bu iş bellekte yapılır ve disk okumasının yanında ihmal edilebilir.

## Kurallar

Minimum degree `t` olan bir B-Tree'de:

- Root dışındaki her node'da en az `t − 1`, en fazla `2t − 1` key vardır.
- k key'li bir iç node'un tam `k + 1` child'ı vardır.
- Bütün leaf'ler **aynı derinliktedir**.

Örnek, t = 2 (her node'da 1 ile 3 key):

```
            [10 | 20]
          /     |      \
   [3 | 7]   [12 | 15]   [25 | 30 | 40]
```

10'dan küçükler solda, 10 ile 20 arası ortada, 20'den büyükler sağda.

## Ekleme: dolan node ikiye bölünür

Yeni key her zaman bir **leaf'e** eklenir. Leaf doluysa önce bölünür: ortadaki key parent'a çıkar, kalanlar iki node olur.

Yukarıdaki tree'ye 35 ekleyelim. Sağdaki leaf dolu:

```
            [10 | 20 | 30]
          /     |     |     \
   [3 | 7]  [12 | 15] [25]  [35 | 40]
```

30 yukarı çıktı, 25 ve 40 ayrıldı, 35 yerine girdi.

Root dolduğunda root da bölünür ve üstüne yeni bir root gelir. B-Tree yalnızca **root'tan** uzar; bütün leaf'lerin aynı derinlikte kalmasının sebebi budur. [AVL tree](/topics/ds-avl-tree/)'deki gibi rotation'a gerek yoktur.

Bu dersteki kod, inerken yolda gördüğü her dolu node'u önceden böler. Böylece leaf'e vardığında yukarı geri dönmek gerekmez.

## B-Tree ve B+Tree

Veritabanlarının çoğu **B+Tree** kullanır. Farkı: asıl kayıtlar yalnızca leaf'lerdedir, iç node'lar sadece yol gösterir ve leaf'ler birbirine bağlıdır. İki kazancı var: iç node'lara daha çok key sığar ve range query ("1–7 Mart siparişleri") ilk leaf'i bulduktan sonra sağa yürümekten ibaret olur.

PostgreSQL'in "btree" dediği index ve MySQL InnoDB'nin tabloları bu ailedendir.

## Nerede kullanılır

- İlişkisel veritabanlarının index'leri: PostgreSQL, MySQL, SQLite.
- Dosya sistemleri: NTFS, APFS, Btrfs.
- Bellekte bile: Rust'ın `BTreeMap`'i. Key'leri yan yana tuttuğu için cache dostudur.

## Artıları

- Çok az disk okumasıyla arama, ekleme ve silme O(log n).
- Her zaman dengeli; bütün leaf'ler aynı derinlikte.
- Sıralı gezinme ve range query desteklenir.

## Eksileri

- Ekleme ve silme kodu uzun (özellikle silmede node birleştirme).
- Node'lar ortalamada tam dolu değildir; bir miktar yer boş durur.
- Rastgele yerlere yazmak çok sayıda sayfayı değiştirir; yazma ağırlıklı sistemler LSM-Tree tercih edebilir.

## Tuzaklar

- B-Tree'deki B'yi "binary" sanmak. B-Tree ikili değildir; bir node'un yüzlerce child'ı olabilir.
- Veritabanında her sütuna index eklemek. Her index ayrı bir B-Tree'dir; her yazma hepsini günceller.
- `LIKE '%kelime'` aramasında index'in işe yarayacağını sanmak. Sıralı key'lerde baştan eşleşme aranabilir, sondan eşleşme aranamaz.
- Bölünme sırasında ortadaki key'i hem parent'ta hem leaf'te bırakmak. B-Tree'de yukarı **taşınır**; leaf'te kopyası kalan B+Tree'dir.

## Kendini sına

### Her node'unda 200 key olan bir B-Tree'nin 3 seviyesine yaklaşık kaç key sığar?

Root 200 key ve 201 child. İkinci seviye 201 × 200 ≈ 40 bin. Üçüncü seviye 201 × 201 × 200 ≈ 8 milyon. Toplam yaklaşık **8 milyon**.

### Neden bellekte duran küçük bir dictionary için B-Tree'nin üstünlüğü azalır?

B-Tree'nin asıl kazancı pahalı disk okumalarını azaltmaktır. Bellekte bir adım 100 ns civarındadır ve fark küçülür. Yine de yan yana duran key'ler sayesinde cache'i iyi kullandığından bellekte de çoğu zaman binary tree'lerden hızlıdır; Rust'ın `BTreeMap` seçimi bu yüzdendir.

### B-Tree'nin yüksekliği ne zaman artar?

Yalnızca **root** bölündüğünde. Leaf bölünmeleri bir key'i yukarı iter; bu itiş root'a kadar zincirlenir ve root da doluysa bölünüp üstüne yeni bir root oluşur. Bütün leaf'ler aynı anda bir seviye derinleşir.
