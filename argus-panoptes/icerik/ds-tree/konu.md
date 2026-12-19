# Binary search tree

Her node'da "soldaki her şey benden küçük, sağdaki her şey benden büyük" kuralının geçerli olduğu [binary tree](/topics/ds-binary-tree/). Bu kural sayesinde arama her adımda tree'nin yarısını eler; balanced bir tree'de arama, ekleme ve silme O(log n)'dir.

## Senaryo

Kaan bir otelin rezervasyon sistemine bakıyor. Odalar sürekli rezerve ediliyor ve iptal ediliyor; resepsiyon da sık sık "14 Mart'tan sonraki ilk boş tarih hangisi?" ya da "bu ay hangi tarihler dolu, sırayla?" diye soruyor.

[Hash table](/topics/ds-hashmap/) bir tarihin dolu olup olmadığını hemen söylüyor, ama "sonraki ilk tarih" ya da "sırayla listele" sorularında çaresiz: tarihler tabloya dağınık yerleşmiş. Sıralı bir [array](/topics/ds-array/) bu soruları iyi cevaplıyor, ama her yeni rezervasyon araya eklenmek için elemanları kaydırıyor.

Kaan'ın istediği, **hem sıralı hem de ekleme ve silmesi ucuz** bir yapı. Binary search tree tam olarak bu ikisinin ortası.

## Kural

```
          8
        /   \
       3     10
      / \      \
     1   6      14
        / \    /
       4   7  13
```

8'in solundaki her değer (3, 1, 6, 4, 7) 8'den küçük; sağındakiler (10, 14, 13) büyük. Aynı kural **her** node için geçerli: 3'ün solunda 1, sağında 6, 4, 7 var.

Kuralı yalnızca node ile child'ları arasında kontrol etmek yetmez. 6'nın sol child'ı 4 olduğu için 6 doğru yerde gibi görünür, ama 4'ün **3'ten büyük** olması da gerekir; çünkü 4, 3'ün sağ subtree'sinde.

## Arama

7'yi arayalım: 8'den küçük → sola. 3'ten büyük → sağa. 6'dan büyük → sağa. 7 bulundu. Her adımda bir subtree tamamen elendi. Bu, [binary search](/topics/algo-binary-search/)'ün tree hâlidir.

## Ekleme

Aramayı yap; düştüğün boş yere yeni node'u koy. 5'i eklemek: 8 → sola, 3 → sağa, 6 → sola, 4 → sağa, boş. 5, 4'ün sağ child'ı olur. Hiçbir eleman kaymaz.

## Silme: üç durum

| Durum | Ne yapılır |
|---|---|
| Node leaf | Doğrudan silinir. |
| Tek child'ı var | Child, node'un yerine geçer. |
| İki child'ı var | Sağ subtree'nin **en küçük** değeri (inorder successor) node'a kopyalanır, sonra o değer sağ subtree'den silinir. |

İki child'lı durumda neden sağ subtree'nin en küçüğü? Çünkü o değer, sol subtree'deki her şeyden büyük ve sağ subtree'de kalan her şeyden küçüktür. Silinen node'un yerine geçtiğinde kural bozulmaz. En küçük değerin sol child'ı olamaz, bu yüzden onu silmek her zaman ilk iki durumdan birine düşer.

## Sıralı listeleme bedava

Tree'yi "önce sol, sonra kendim, sonra sağ" sırasıyla gezersen (inorder, bkz. [tree traversal](/topics/algo-tree-traversal/)) değerler **küçükten büyüğe** çıkar: 1, 3, 4, 6, 7, 8, 10, 13, 14. Kaan'ın "sırayla listele" sorusu O(n)'de cevaplanır.

## Denge her şeydir

| İşlem | Dengeli BST | Dengesiz (zincir) |
|---|---|---|
| Arama | O(log n) | O(n) |
| Ekleme | O(log n) | O(n) |
| Silme | O(log n) | O(n) |
| Sıralı listeleme | O(n) | O(n) |

Değerler **sıralı** gelirse (1, 2, 3, 4, …) her yeni değer bir öncekinin sağına eklenir ve tree bir zincire döner. Rezervasyon tarihleri tam da böyle, sıralı gelebilir. Bu yüzden gerçek sistemler kendini dengeleyen tree'ler kullanır: [AVL tree](/topics/ds-avl-tree/), red-black tree, [B-Tree](/topics/ds-b-tree/).

## Nerede kullanılır

- Dillerin sıralı dictionary'leri: Java'nın `TreeMap`'i, C++'ın `std::map`'i (red-black tree), Rust'ın `BTreeMap`'i (B-Tree).
- Veritabanı index'leri (B-Tree ailesi).
- "Bir değerden büyük ilk eleman", "aralıktaki elemanlar" gibi sıra sorgularının gerektiği her yer.

## Artıları

- Hem sıralı hem dinamik: ekleme ve silme sırasında sıra korunur.
- Dengeliyse arama, ekleme, silme O(log n).
- Sıra sorguları (en küçük, en büyük, sonraki, önceki, aralık) doğal olarak desteklenir.

## Eksileri

- Kendi başına dengede kalmaz; sıralı girdi onu zincire çevirir.
- Hash table'dan yavaş: O(1) yerine O(log n); node'lar dağınık olduğu için cache dostu değil.
- Silme işlemi üç durumla birlikte hata yapmaya açık.

## Tuzaklar

- BST'yi doğrularken yalnızca `sol < node < sağ` kontrolü yapmak. Her node, atalarından gelen bir alt ve üst sınırın içinde kalmalıdır. Doğru yöntem sınırları recursion boyunca aşağı taşımaktır.
- Tekrar eden değerleri düşünmemek. Ya hiç kabul etme, ya hep bir tarafa (örneğin sağa) koy, ya da node'da sayaç tut. Kararını baştan ver.
- İki child'lı silmede successor'ı kopyaladıktan sonra onu sağ subtree'den silmeyi unutmak: değer iki kez görünür.
- "BST'de arama O(log n)" demek. Bu yalnızca balanced tree için doğru.

## Kendini sına

### 5, 3, 8, 1, 4 sırasıyla boş bir BST'ye eklenirse root ve yükseklik ne olur? 1, 3, 4, 5, 8 sırasıyla eklenirse?

İlk sırada root 5'tir; 3 ve 8 onun child'ları, 1 ve 4 de 3'ün child'ları. Yükseklik **3**. İkinci sırada her değer bir öncekinin sağına eklenir; tree 5 node'luk bir zincirdir ve yükseklik **5**. Aynı değerler, farklı sıra, bambaşka performans.

### Yukarıdaki örnek tree'den 3'ü silersen yerine hangi değer geçer?

3'ün iki child'ı var. Sağ subtree'sinin (6, 4, 7) en küçüğü **4**'tür. 4, 3'ün yerine kopyalanır ve eski 4 leaf'i silinir. Yeni tree'de 4'ün solunda 1, sağında 6 ve 7 durur.

### Bir BST'de k'inci en küçük değeri nasıl bulursun?

Inorder gezinme değerleri küçükten büyüğe verir. Gezerken bir sayaç tut; sayaç k'ye ulaştığında o node cevaptır. Zaman O(h + k). Bu soru sık sorulursa her node'da subtree'sinin boyutunu tutmak cevabı O(h)'ye indirir.
