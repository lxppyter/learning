# Binary tree

Her node'un en fazla iki çocuğu (sol ve sağ) olduğu ağaç. Ağaç sorularının neredeyse hepsi tek bir düşünceyle çözülür: "sol alt ağacı çöz, sağ alt ağacı çöz, ikisini birleştir."

## Senaryo

Ece bir şirketin organizasyon şemasını görselleştiriyor. Her yöneticinin en fazla iki doğrudan raporu var. İK'dan üç soru geliyor: şemada kaç kişi var, en uzun yönetim zinciri kaç kademe ve şema aynalanırsa (sağ ve sol yer değiştirirse) nasıl görünür?

Ece önce döngülerle denedi ve kaybolmaya başladı: her kişinin kaç çocuğu olduğu belirsiz, nereye kadar ineceği belirsiz. Sonra fark etti ki her yönetici, altındaki ekibin **kendisi de** bir şema. "Bu şemada kaç kişi var?" sorusunun cevabı, "solda kaç kişi var + sağda kaç kişi var + ben" oluyor. Soru kendini daha küçük hâliyle tekrar ediyor.

## Terimler

```
        1          ← root (kök)
      /   \
     2     3       ← 2 ve 3, 1'in çocukları (child)
    / \     \
   4   5     6     ← 4, 5, 6 yaprak (leaf): çocuğu yok
```

- **root**: en üstteki node.
- **leaf**: hiç çocuğu olmayan node.
- **depth** (derinlik): bir node'un köke uzaklığı. Kökün derinliği 0.
- **height** (yükseklik): kökten en uzak yaprağa giden yoldaki node sayısı. Yukarıdaki ağacın yüksekliği 3.
- **subtree** (alt ağaç): bir node ve onun altındaki her şey.

## Recursion ile düşünmek

Bir binary tree ya boştur ya da bir kök ve iki alt ağaçtan oluşur. Alt ağaçlar da binary tree'dir. Bu tanım kendine dayandığı için, ağaç üzerindeki işlemler de doğal olarak recursive yazılır:

```
boyut(ağaç)     = ağaç boşsa 0, değilse 1 + boyut(sol) + boyut(sağ)
yükseklik(ağaç) = ağaç boşsa 0, değilse 1 + max(yükseklik(sol), yükseklik(sağ))
aynala(ağaç)    = sol ve sağı yer değiştir, sonra ikisini de aynala
```

Her fonksiyonun iki parçası var: **temel durum** (boş ağaç) ve **küçültülmüş soru** (alt ağaçlar). Temel durumu unutursan recursion hiç durmaz.

## Adım adım: yükseklik

Yukarıdaki ağaç için `yükseklik(1)`:

| Çağrı | Sol | Sağ | Sonuç |
|---|---|---|---|
| yükseklik(4) | 0 | 0 | 1 |
| yükseklik(5) | 0 | 0 | 1 |
| yükseklik(2) | 1 | 1 | 2 |
| yükseklik(6) | 0 | 0 | 1 |
| yükseklik(3) | 0 | 1 | 2 |
| yükseklik(1) | 2 | 2 | 3 |

Önce yapraklar cevap verir, cevaplar yukarı doğru birleşir. Her node bir kez ziyaret edilir: **O(n)**. Recursion derinliği ağacın yüksekliği kadardır: alan **O(h)**.

## Ağacı array ile yazmak

Test ve mülakatta ağaçlar çoğu zaman seviye seviye yazılmış bir array olarak verilir; boş yerler `null`'dır:

```
[1, 2, 3, 4, 5, null, 6]
```

Bu, ağacı soldan sağa, yukarıdan aşağıya okumaktır. Array'den ağaç kurmak için bir [queue](/topics/ds-queue/) kullanılır: sıradaki node'u kuyruktan al, array'den sıradaki iki değeri onun sol ve sağ çocuğu yap, çocukları kuyruğa ekle.

## Dengeli ve dengesiz

n node'lu bir binary tree'nin yüksekliği iki uç arasında değişir:

| Şekil | Yükseklik |
|---|---|
| Tam dolu ve dengeli | yaklaşık log₂ n |
| Her node'un tek çocuğu var (zincir) | n |

Ağaç üzerindeki işlemlerin çoğu yüksekliğe bağlı olduğu için bu fark kritiktir. 1 milyon node'lu dengeli bir ağaçta yükseklik 20 civarındadır, zincir hâlinde 1 milyon. [AVL tree](/topics/ds-avl-tree/) gibi yapılar bu yüzden ağacı dengede tutmaya uğraşır.

## Nerede kullanılır

- [Binary search tree](/topics/ds-tree/), [heap](/topics/ds-heap/), [AVL tree](/topics/ds-avl-tree/), [segment tree](/topics/ds-segment-tree/): hepsi binary tree'nin özel hâlleridir.
- Derleyicilerde ifade ağaçları: `(3 + 4) * 2` bir ağaç olarak tutulur ve recursive hesaplanır.
- Huffman kodlaması: sıkıştırmada kullanılan kod ağacı.
- Karar ağaçları.

## Artıları

- Hiyerarşik veriyi doğal biçimde temsil eder.
- Recursive düşünceyle kısa ve doğru kod yazmayı sağlar.
- Dengeli tutulursa arama, ekleme ve silme O(log n) olan yapıların temelidir.

## Eksileri

- Kendi başına bir sıra kuralı yoksa, bir değeri bulmak için bütün ağacı gezmek gerekir: O(n).
- Dengesiz ağaç zincire dönüşür ve her şey O(n) olur.
- Recursion derin ağaçlarda call stack'i taşırabilir.

## Tuzaklar

- Temel durumu (`node == null`) unutmak ya da yanlış değer döndürmek. Boş ağacın yüksekliği 0'dır, -1 değil (bazı kaynaklar kenar sayar ve -1 der; hangi tanımı kullandığını söyle).
- Yüksekliği node sayısı mı kenar sayısı mı olarak ölçtüğünü karıştırmak. Tek node'lu ağaç bir tanımda 1, diğerinde 0'dır.
- Çok derin (zincir biçimli) ağaçlarda recursion'ın stack overflow vermesi. Böyle girdiler beklenirse açık bir stack ya da queue ile döngü yaz.
- Ağacı aynalarken önce sol çocuğu aynalayıp sonra yer değiştirmek ile önce yer değiştirmek aynı sonucu verir; ama yerinde değiştirirken referansı kaybetmemek için geçici değişken kullan.

## Kendini sına

### Yüksekliği 4 olan bir binary tree'de en fazla kaç node olabilir?

Her seviyede node sayısı en fazla iki katına çıkar: 1 + 2 + 4 + 8 = **15**. Genel formül 2ʰ − 1'dir.

### Bir binary tree'deki yaprak sayısını recursive nasıl bulursun?

Boş ağaç için 0. Çocuğu olmayan node için 1. Diğer durumlarda sol alt ağacın yaprak sayısı + sağ alt ağacın yaprak sayısı. Her node bir kez ziyaret edildiği için O(n).

### `[1, null, 2, null, 3]` array'i nasıl bir ağaç tarif eder ve yüksekliği kaçtır?

1 kök; sol çocuğu yok, sağ çocuğu 2. 2'nin sol çocuğu yok, sağ çocuğu 3. Bu, sağa doğru uzanan bir zincirdir ve yüksekliği **3**'tür. Üç node'lu dengeli bir ağacın yüksekliği 2 olurdu.
