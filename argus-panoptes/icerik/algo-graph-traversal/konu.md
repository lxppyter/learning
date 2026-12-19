# BFS ve DFS

Bir graph'ı gezmenin iki yolu. BFS (breadth-first search) başlangıca yakın olandan başlayarak halka halka yayılır. DFS (depth-first search) bir yolu sonuna kadar izler, tıkanınca geri döner. İkisi de O(V + E)'dir.

## Senaryo

Onur bir alışveriş merkezinde kaybolan yeğenini arıyor. İki yöntem düşünüyor:

- **Yayılarak:** önce yan mağazalara bak, sonra onların yanındakilere. Yeğeni yakındaysa çabuk bulur ve bulduğunda **en kısa** yoldan bulmuş olur.
- **Derine giderek:** bir koridora gir, sonuna kadar yürü, çıkmaz sokaksa son kavşağa dön, başka koridoru dene. Aklında yalnızca geldiği yolu tutması yeter.

İkisinde de unutmaması gereken bir şey var: **baktığı mağazaları işaretlemek**. Yoksa aynı halkada sonsuza kadar döner.

## Tek fark: bekleyenleri nerede tutuyorsun?

[Graph](/topics/ds-graph/):

```
A ── B ── D
│    │
C ── E ── F
```

Komşular alfabetik sırayla geziliyor, başlangıç A.

| | Bekleyenler | Ziyaret sırası |
|---|---|---|
| BFS | [queue](/topics/ds-queue/): ilk giren ilk çıkar | A B C D E F |
| DFS | [stack](/topics/ds-stack/) ya da recursion | A B D E C F |

Queue'yu stack ile değiştirmek, yayılan aramayı derine dalan aramaya çevirir.

## BFS neden en kısa yolu bulur?

BFS önce 1 adım uzaktakileri, sonra 2 adım uzaktakileri işler. Bir node'a **ilk** ulaştığın an, ona en az kenarla ulaştığın andır.

| Uzaklık | Node'lar |
|---|---|
| 0 | A |
| 1 | B, C |
| 2 | D, E |
| 3 | F |

Her node'a nereden gelindiğini (`parent`) yazarsak yolu geriye doğru izleyebiliriz: F ← E ← B ← A.

Bu yalnızca bütün kenarlar **eşit maliyetliyse** doğrudur. Yolların süresi farklıysa [Dijkstra](/topics/algo-dijkstra/) gerekir.

## DFS ne zaman?

- Bağlı parçaları (connected components) saymak: ziyaret edilmemiş her node'dan yeni bir gezi başlat.
- Döngü bulmak.
- [Topological sort](/topics/algo-topological-sort/).
- Bütün yolları ya da kombinasyonları denemek: [backtracking](/topics/pattern-backtracking/).

## Izgara da bir graph'tır

Ada sayma gibi sorularda hazır bir graph verilmez. Her hücre bir node, yan yana olan hücreler arasında bir kenar vardır. Komşu listesi kurmana gerek yok; komşular koordinattan hesaplanır: yukarı, aşağı, sol, sağ.

## Maliyet

Her node bir kez işlenir, her kenara en fazla iki kez bakılır: **O(V + E)**. Ziyaret işaretleri ve bekleyenler için **O(V)** alan.

BFS'te bekleyenler en geniş halka kadar, DFS'te en uzun yol kadar yer kaplar.

## Nerede kullanılır

- Sosyal ağda kaç kişi üzerinden tanışıldığı, labirent ve oyunlarda en az hamle (BFS).
- Web tarayıcı botları: sayfadan sayfaya bağlantı izlemek (BFS).
- Paket yöneticilerinde döngüsel bağımlılık bulmak (DFS).
- Çöp toplayıcı (garbage collector): köklerden ulaşılabilen nesneleri işaretlemek.

## Artıları

- O(V + E): graph'ın boyuyla doğru orantılı.
- BFS kenar sayısı olarak en kısa yolu garanti eder.
- DFS yazması kısa, birçok graph algoritmasının temelidir.

## Eksileri

- BFS geniş graph'ta çok bellek tutar.
- Recursive DFS derin graph'ta çağrı yığınını taşırabilir.
- İkisi de ağırlıklı kenarlarda en kısa yolu bulmaz.

## Tuzaklar

- Ziyaret işaretini node'u queue'dan **çıkarırken** koymak. Aynı node queue'ya defalarca girer. İşareti **eklerken** koy.
- DFS'in bulduğu ilk yolu en kısa sanmak.
- Yalnızca bir node'dan başlayıp bütün graph'ın gezildiğini varsaymak. Bağlı olmayan parçalar görülmez.
- BFS'te array'in başından `shift` ile almak: JavaScript'te O(n) olabilir. Baş index'i tut ya da seviyeleri ayrı listelerde gez.

## Kendini sına

### Bir şirketin ağında, belirli bir sunucuya en fazla 3 bağlantı uzaklıktaki makineleri istiyorsun. Hangisini kullanırsın?

BFS. Katman katman ilerlediği için 3. halkadan sonra durmak yeterlidir. DFS bir makineye önce uzun bir yoldan varıp onu yanlış uzaklıkla işaretleyebilir.

### 4 satır 5 sütunluk bir ızgarada ada saymanın maliyeti nedir?

Node sayısı 20, her hücrenin en fazla 4 komşusu var. Her hücre bir kez ziyaret edilir: O(satır × sütun) = en fazla 20 hücre ve 80 komşu kontrolü.

### Yönsüz graph'ta döngü nasıl bulunur?

DFS ile gez. Ziyaret edilmiş bir komşu gördüğünde, bu komşu **geldiğin node değilse** döngü vardır. Geldiğin node'u ayırmak gerekir, çünkü yönsüz kenar iki tarafta da görünür.
