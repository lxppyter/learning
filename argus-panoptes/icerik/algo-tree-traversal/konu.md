# Tree traversal

Bir tree'nin bütün node'larını belirli bir sırayla gezmek. Preorder, inorder, postorder ve level order olmak üzere dört temel sıra vardır; hangisini seçtiğin, neyi önce bilmen gerektiğine bağlıdır.

## Senaryo

Elif bilgisayarındaki bir klasör tree'siyle üç farklı iş yapacak:

1. Klasör yapısını ekrana yazmak: önce klasörün adı, sonra içindekiler.
2. Her klasörün toplam boyutunu bulmak: önce **içindekilerin** boyutu bilinmeli.
3. En üstten başlayarak kat kat listelemek: önce birinci seviye, sonra ikinci.

Aynı tree, aynı node'lar. Değişen tek şey, node'un kendi işini child'larından **önce mi, sonra mı** yaptığı.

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

İlk üçü derine iner (DFS) ve call stack'ini ya da bir [stack](/topics/ds-stack/)'i kullanır. Level order yayılır (BFS) ve bir [queue](/topics/ds-queue/) kullanır.

## Hangisi ne zaman?

- **Preorder:** parent'ın bilgisi child'lara akıyorsa. Klasör yazdırmak, tree'yi kopyalamak, root'tan leaf'e yol toplamak.
- **Inorder:** [binary search tree](/topics/ds-tree/)'de değerleri **sıralı** görmek.
- **Postorder:** child'ların sonucu parent'a lazımsa. Klasör boyutu, yükseklik, tree'yi silmek, ifade hesaplamak.
- **Level order:** kat önemliyse. En sığ leaf, sağdan görünüm, kat ortalaması.

## Recursion olmadan inorder

Recursive sürüm üç satırdır, ama çok derin tree'de call stack'i dolar. Aynı işi kendi stack'imizle yaparız:

1. Gidebildiğin kadar sola in, geçtiğin her node'u stack'e koy.
2. Stack'ten bir node al, işle. (Her çağrıda tek node verirsen bu bir [iterator](/topics/pattern-iterator/) olur.)
3. Onun **sağına** geç ve 1'e dön.

Yukarıdaki tree'nin ilk adımları: 4, 2, 1 stack'e girer → 1 işlenir → sağı yok → 2 işlenir → sağındaki 3'e geçilir → 3 işlenir → 4 işlenir…

## Level order'da katları ayırmak

Queue'dan alırken katların nerede bittiğini bilmek için tek bir numara yeter: turun **başında** queue'nun boyunu oku. O kadar node bu kattadır; bu sırada eklenenler bir sonraki katındır.

## Maliyet

Dört sıra da her node'a bir kez uğrar: **O(n)** süre. Alan farklıdır:

| | Alan | En kötü tree |
|---|---|---|
| DFS | O(h), tree'nin yüksekliği | zincir gibi uzayan tree |
| BFS | O(w), en geniş kat | tam dolu tree (son kat n/2) |

## Nerede kullanılır

- Compiler'lar: ifade tree'sini postorder gezerek hesaplamak ya da kod üretmek.
- Tarayıcıda DOM'u dolaşmak, yapılandırma ve JSON tree'lerini işlemek.
- Tree'yi dosyaya yazıp geri kurmak (serialize): preorder ve boş işaretleri.
- `du` komutu: klasör boyutlarını postorder toplar.

## Artıları

- O(n): her node'a bir kez uğrar.
- Recursive sürümleri çok kısadır.
- Çoğu tree sorusu bu dört pattern'dan birinin küçük bir değişikliğidir.

## Eksileri

- Derin tree'de recursion call stack'ini doldurabilir.
- Level order geniş tree'de çok bellek tutar.
- Tek bir değeri aramak için bütün tree'yi gezmek gereksizdir; sıralı tree'de O(h) arama vardır.

## Tuzaklar

- Inorder'ın her tree'de sıralı sonuç verdiğini sanmak. Yalnızca binary search tree'de verir.
- Level order'da döngü içinde büyüyen queue'nun boyunu kullanmak. Boyu turun başında bir değişkene al.
- Elle yazılan preorder'da stack'e önce solu koymak. Stack son gireni önce verir; solun önce işlenmesi için **önce sağı** koy.
- Boş tree'yi (root yok) unutmak.

## Kendini sına

### Preorder'ı `[1, 2, 3]` olan kaç farklı binary tree vardır?

Beş. Üç node'lu binary tree'nin 5 farklı şekli vardır ve her şekle 1, 2, 3 preorder sırasıyla tek biçimde yerleşir. Bu yüzden tek bir sıra tree'yi belirlemeye yetmez; preorder **ve** inorder birlikte (değerler farklıysa) yeter.

### Tree'yi bellekten silerken neden postorder gerekir?

Node'u child'larından önce silersen child'lara giden pointer'ları kaybedersin. Postorder önce child'ları siler, en son node'un kendisini.

### 1 milyon node'luk, yalnızca sağa uzayan bir tree'de hangi gezinme az bellek kullanır?

Level order: her katta tek node olduğu için queue'da en fazla bir eleman durur. Recursive DFS ise 1 milyon derinliğe iner ve çoğu dilde call stack'ini taşırır.
