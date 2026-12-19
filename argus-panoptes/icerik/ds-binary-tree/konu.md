# Binary tree

Her node'un en fazla iki child'ı (sol ve sağ) olduğu tree. Tree sorularının neredeyse hepsi tek bir düşünceyle çözülür: "sol subtree'yi çöz, sağ subtree'yi çöz, ikisini birleştir."

## Senaryo

Ece bir şirketin organizasyon şemasını görselleştiriyor. Her yöneticinin en fazla iki doğrudan raporu var. İK'dan üç soru geliyor: şemada kaç kişi var, en uzun yönetim zinciri kaç kademe ve şema aynalanırsa (sağ ve sol yer değiştirirse) nasıl görünür?

Ece önce döngülerle denedi ve kaybolmaya başladı: her kişinin kaç child'ı olduğu belirsiz, nereye kadar ineceği belirsiz. Sonra fark etti ki her yönetici, altındaki ekibin **kendisi de** bir şema. "Bu şemada kaç kişi var?" sorusunun cevabı, "solda kaç kişi var + sağda kaç kişi var + ben" oluyor. Soru kendini daha küçük hâliyle tekrar ediyor.

## Terimler

```
        1          ← root (kök)
      /   \
     2     3       ← 2 ve 3, 1'in child'ları (child)
    / \     \
   4   5     6     ← 4, 5, 6 leaf (yaprak): child'ı yok
```

- **root**: en üstteki node.
- **leaf**: hiç child'ı olmayan node.
- **depth** (derinlik): bir node'un root'a uzaklığı. Root'un derinliği 0.
- **height** (yükseklik): root'tan en uzak leaf'e giden yoldaki node sayısı. Yukarıdaki tree'nin yüksekliği 3.
- **subtree** (alt ağaç): bir node ve onun altındaki her şey.

## Recursion ile düşünmek

Bir binary tree ya boştur ya da bir root ve iki subtree'den oluşur. Subtree'ler de binary tree'dir. Bu tanım kendine dayandığı için, tree üzerindeki işlemler de doğal olarak recursive yazılır:

```
boyut(tree)     = tree boşsa 0, değilse 1 + boyut(sol) + boyut(sağ)
yükseklik(tree) = tree boşsa 0, değilse 1 + max(yükseklik(sol), yükseklik(sağ))
aynala(tree)    = sol ve sağı yer değiştir, sonra ikisini de aynala
```

Her fonksiyonun iki parçası var: **base case** (boş tree) ve **küçültülmüş soru** (subtree'ler). Base case'i unutursan recursion hiç durmaz.

## Adım adım: yükseklik

Yukarıdaki tree için `yükseklik(1)`:

| Çağrı | Sol | Sağ | Sonuç |
|---|---|---|---|
| yükseklik(4) | 0 | 0 | 1 |
| yükseklik(5) | 0 | 0 | 1 |
| yükseklik(2) | 1 | 1 | 2 |
| yükseklik(6) | 0 | 0 | 1 |
| yükseklik(3) | 0 | 1 | 2 |
| yükseklik(1) | 2 | 2 | 3 |

Önce leaf'ler cevap verir, cevaplar yukarı doğru birleşir. Her node bir kez ziyaret edilir: **O(n)**. Recursion derinliği tree'nin yüksekliği kadardır: alan **O(h)**.

## Tree'yi array ile yazmak

Test ve mülakatta tree'ler çoğu zaman seviye seviye yazılmış bir array olarak verilir; boş yerler `null`'dır:

```
[1, 2, 3, 4, 5, null, 6]
```

Bu, tree'yi soldan sağa, yukarıdan aşağıya okumaktır. Array'den tree kurmak için bir [queue](/topics/ds-queue/) kullanılır: sıradaki node'u queue'dan al, array'den sıradaki iki değeri onun sol ve sağ child'ı yap, child'ları queue'ya ekle.

## Dengeli ve dengesiz

n node'lu bir binary tree'nin yüksekliği iki uç arasında değişir:

| Şekil | Yükseklik |
|---|---|
| Tam dolu ve dengeli | yaklaşık log₂ n |
| Her node'un tek child'ı var (zincir) | n |

Tree üzerindeki işlemlerin çoğu yüksekliğe bağlı olduğu için bu fark kritiktir. 1 milyon node'lu balanced bir tree'de yükseklik 20 civarındadır, zincir hâlinde 1 milyon. [AVL tree](/topics/ds-avl-tree/) gibi yapılar bu yüzden tree'yi dengede tutmaya uğraşır.

## Nerede kullanılır

- [Binary search tree](/topics/ds-tree/), [heap](/topics/ds-heap/), [AVL tree](/topics/ds-avl-tree/), [segment tree](/topics/ds-segment-tree/): hepsi binary tree'nin özel hâlleridir.
- Compiler'larda ifade tree'leri: `(3 + 4) * 2` bir tree olarak tutulur ve recursive hesaplanır.
- Huffman kodlaması: sıkıştırmada kullanılan kod tree'si.
- Decision tree'ler.

## Artıları

- Hiyerarşik veriyi doğal biçimde temsil eder.
- Recursive düşünceyle kısa ve doğru kod yazmayı sağlar.
- Dengeli tutulursa arama, ekleme ve silme O(log n) olan yapıların temelidir.

## Eksileri

- Kendi başına bir sıra kuralı yoksa, bir değeri bulmak için bütün tree'yi gezmek gerekir: O(n).
- Dengesiz tree zincire dönüşür ve her şey O(n) olur.
- Recursion derin tree'lerde call stack'i taşırabilir.

## Tuzaklar

- Base case'i (`node == null`) unutmak ya da yanlış değer döndürmek. Boş tree'nin yüksekliği 0'dır, -1 değil (bazı kaynaklar edge sayar ve -1 der; hangi tanımı kullandığını söyle).
- Yüksekliği node sayısı mı edge sayısı mı olarak ölçtüğünü karıştırmak. Tek node'lu tree bir tanımda 1, diğerinde 0'dır.
- Çok derin (zincir biçimli) tree'lerde recursion'ın stack overflow vermesi. Böyle girdiler beklenirse açık bir stack ya da queue ile döngü yaz.
- Tree'yi aynalarken önce sol child'ı aynalayıp sonra yer değiştirmek ile önce yer değiştirmek aynı sonucu verir; ama yerinde değiştirirken referansı kaybetmemek için geçici değişken kullan.

## Kendini sına

### Yüksekliği 4 olan bir binary tree'de en fazla kaç node olabilir?

Her seviyede node sayısı en fazla iki katına çıkar: 1 + 2 + 4 + 8 = **15**. Genel formül 2ʰ − 1'dir.

### Bir binary tree'deki leaf sayısını recursive nasıl bulursun?

Boş tree için 0. Child'ı olmayan node için 1. Diğer durumlarda sol subtree'nin leaf sayısı + sağ subtree'nin leaf sayısı. Her node bir kez ziyaret edildiği için O(n).

### `[1, null, 2, null, 3]` array'i nasıl bir tree tarif eder ve yüksekliği kaçtır?

1 root; sol child'ı yok, sağ child'ı 2. 2'nin sol child'ı yok, sağ child'ı 3. Bu, sağa doğru uzanan bir zincirdir ve yüksekliği **3**'tür. Üç node'lu balanced bir tree'nin yüksekliği 2 olurdu.
