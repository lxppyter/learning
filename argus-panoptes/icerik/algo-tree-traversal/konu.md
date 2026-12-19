# Tree traversal

Bir ağacın bütün node'larını belirli bir sırayla gezmek. Preorder, inorder, postorder ve level order olmak üzere dört temel sıra vardır; hangisini seçtiğin, neyi önce bilmen gerektiğine bağlıdır.

## Senaryo

Elif bilgisayarındaki bir klasör ağacıyla üç farklı iş yapacak:

1. Klasör yapısını ekrana yazmak: önce klasörün adı, sonra içindekiler.
2. Her klasörün toplam boyutunu bulmak: önce **içindekilerin** boyutu bilinmeli.
3. En üstten başlayarak kat kat listelemek: önce birinci seviye, sonra ikinci.

Aynı ağaç, aynı node'lar. Değişen tek şey, node'un kendi işini çocuklarından **önce mi, sonra mı** yaptığı.

## Dört sıra

```
        4
       / \
      2   6
     / \ / \
    1  3 5  7
```

| Sıra | Kural | Sonuç |
|---|---|---|
| Preorder | node, sol, sağ | 4 2 1 3 6 5 7 |
| Inorder | sol, node, sağ | 1 2 3 4 5 6 7 |
| Postorder | sol, sağ, node | 1 3 2 5 7 6 4 |
| Level order | kat kat, soldan sağa | 4 2 6 1 3 5 7 |

İsimler node'un **ne zaman** işlendiğini söyler: pre önce, in arada, post sonra. Sol her zaman sağdan önce gelir.

İlk üçü derine iner (DFS) ve çağrı yığınını ya da bir [stack](/topics/ds-stack/)'i kullanır. Level order yayılır (BFS) ve bir [queue](/topics/ds-queue/) kullanır.

## Hangisi ne zaman?

- **Preorder:** ebeveynin bilgisi çocuklara akıyorsa. Klasör yazdırmak, ağacı kopyalamak, kökten yaprağa yol toplamak.
- **Inorder:** [binary search tree](/topics/ds-tree/)'de değerleri **sıralı** görmek.
- **Postorder:** çocukların sonucu ebeveyne lazımsa. Klasör boyutu, yükseklik, ağacı silmek, ifade hesaplamak.
- **Level order:** kat önemliyse. En sığ yaprak, sağdan görünüm, kat ortalaması.

## Recursion olmadan inorder

Recursive sürüm üç satırdır, ama çok derin ağaçta çağrı yığını dolar. Aynı işi kendi stack'imizle yaparız:

1. Gidebildiğin kadar sola in, geçtiğin her node'u stack'e koy.
2. Stack'ten bir node al, işle.
3. Onun **sağına** geç ve 1'e dön.

Yukarıdaki ağacın ilk adımları: 4, 2, 1 stack'e girer → 1 işlenir → sağı yok → 2 işlenir → sağındaki 3'e geçilir → 3 işlenir → 4 işlenir…

## Level order'da katları ayırmak

Queue'dan alırken katların nerede bittiğini bilmek için tek bir numara yeter: turun **başında** queue'nun boyunu oku. O kadar node bu kattadır; bu sırada eklenenler bir sonraki katındır.

## Maliyet

Dört sıra da her node'a bir kez uğrar: **O(n)** süre. Alan farklıdır:

| | Alan | En kötü ağaç |
|---|---|---|
| DFS | O(h), ağacın yüksekliği | zincir gibi uzayan ağaç |
| BFS | O(w), en geniş kat | tam dolu ağaç (son kat n/2) |

## Nerede kullanılır

- Derleyiciler: ifade ağacını postorder gezerek hesaplamak ya da kod üretmek.
- Tarayıcıda DOM'u dolaşmak, yapılandırma ve JSON ağaçlarını işlemek.
- Ağacı dosyaya yazıp geri kurmak (serialize): preorder ve boş işaretleri.
- `du` komutu: klasör boyutlarını postorder toplar.

## Artıları

- O(n): her node'a bir kez uğrar.
- Recursive sürümleri çok kısadır.
- Çoğu ağaç sorusu bu dört kalıptan birinin küçük bir değişikliğidir.

## Eksileri

- Derin ağaçta recursion çağrı yığınını doldurabilir.
- Level order geniş ağaçta çok bellek tutar.
- Tek bir değeri aramak için bütün ağacı gezmek gereksizdir; sıralı ağaçta O(h) arama vardır.

## Tuzaklar

- Inorder'ın her ağaçta sıralı sonuç verdiğini sanmak. Yalnızca binary search tree'de verir.
- Level order'da döngü içinde büyüyen queue'nun boyunu kullanmak. Boyu turun başında bir değişkene al.
- Elle yazılan preorder'da stack'e önce solu koymak. Stack son gireni önce verir; solun önce işlenmesi için **önce sağı** koy.
- Boş ağacı (kök yok) unutmak.

## Kendini sına

### Preorder'ı `[1, 2, 3]` olan kaç farklı ikili ağaç vardır?

Beş. Üç node'lu ikili ağacın 5 farklı şekli vardır ve her şekle 1, 2, 3 preorder sırasıyla tek biçimde yerleşir. Bu yüzden tek bir sıra ağacı belirlemeye yetmez; preorder **ve** inorder birlikte (değerler farklıysa) yeter.

### Ağacı bellekten silerken neden postorder gerekir?

Node'u çocuklarından önce silersen çocuklara giden işaretçileri kaybedersin. Postorder önce çocukları siler, en son node'un kendisini.

### 1 milyon node'luk, yalnızca sağa uzayan bir ağaçta hangi gezinme az bellek kullanır?

Level order: her katta tek node olduğu için queue'da en fazla bir eleman durur. Recursive DFS ise 1 milyon derinliğe iner ve çoğu dilde çağrı yığınını taşırır.
