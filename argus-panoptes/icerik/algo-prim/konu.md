# Prim

Bütün node'ları en düşük toplam maliyetle birbirine bağlamak. Bir node'dan başlar ve tree'ye her adımda **dışarıya çıkan en ucuz edge'i** ekler. Sonuca minimum spanning tree (MST) denir. [Heap](/topics/ds-heap/) ile O(E log V).

## Senaryo

Ceren dört köye elektrik hattı çekecek bir ekibi yönetiyor. Her iki köy arası hattın maliyeti belli. Amaç bütün köylerin elektrik alması; hangi köyün hangisine doğrudan bağlı olduğu önemli değil.

İlk taslakta her köy merkeze bağlanmış: 120 bin lira. Ceren bir şey fark ediyor. Merkeze uzak bir köyü, elektrik almış **neighbor** köyden beslemek çok daha ucuz. Fazladan hiçbir hat da gerekmiyor: cycle oluşturan bir hat söküldüğünde herkes hâlâ bağlıdır.

## Minimum spanning tree nedir?

- Bütün node'ları birbirine bağlar.
- Cycle içermez. V node için tam **V − 1** edge.
- Bu şartları sağlayanlar arasında toplam maliyeti en küçük olandır.

Bu, en kısa yol tree'si **değildir**. MST toplam hat uzunluğunu küçültür; iki köy arasındaki yol en kısa olmayabilir.

## Prim: lekeyi büyüt

Bir node'dan başla. Her adımda, tree'deki bir node'u tree'de **olmayan** bir node'a bağlayan en ucuz edge'i ekle.

Edge'ler: A–B 1, A–C 4, B–C 2, B–D 6, C–D 3. Başlangıç A.

| Adım | Tree'deki node'lar | Dışarı çıkan edge'ler | Seçilen |
|---|---|---|---|
| 1 | A | A–B 1, A–C 4 | A–B **1** |
| 2 | A, B | A–C 4, B–C 2, B–D 6 | B–C **2** |
| 3 | A, B, C | B–D 6, C–D 3 | C–D **3** |

Toplam **6**. A–C, 3. adımda artık dışarı çıkmıyor; iki ucu da tree'de olduğu için atlanır.

## Neden greedy seçim doğru?

Tree'deki node'lar bir kıyıda, diğerleri karşı kıyıda olsun. Karşıya geçen **en ucuz** edge'i düşün. Her spanning tree karşıya en az bir edge'le geçmek zorundadır. En ucuz olan yerine başka bir edge kullanan bir çözümde ikisini değiştirirsek bağlantı bozulmaz, maliyet artmaz. Demek ki en ucuzunu seçmek her zaman güvenlidir. Buna kesit özelliği (cut property) denir.

## Dijkstra'ya çok benziyor

Kod neredeyse aynı. Fark tek bir sayıda:

| | Heap'teki öncelik |
|---|---|
| Dijkstra | **başlangıçtan** buraya toplam uzaklık |
| Prim | tree'ye bağlayan **tek edge'in** maliyeti |

## Prim mi, Kruskal mı?

| | Prim | [Kruskal](/topics/algo-kruskal/) |
|---|---|---|
| Nasıl büyür? | tek parça, yayılarak | birçok parça, birleşerek |
| Yardımcı yapı | heap | sıralama + union-find |
| İyi olduğu yer | kalabalık graph | sparse graph, edge listesi |

İkisi de aynı toplam maliyeti bulur.

## Nerede kullanılır

- Elektrik, su, fiber ve yol ağlarının planlanması.
- Devre kartlarında bağlantı uzunluğunu azaltmak.
- Gezgin satıcı gibi zor problemlere yaklaşık çözüm üretmek.
- Labirent üretmek: ızgaraya rastgele weight verip MST almak.

## Artıları

- Her zaman en düşük toplam maliyeti verir.
- Kalabalık graph'ta komşuluk matrisiyle O(V²), heap'e gerek kalmadan.
- Dijkstra'yı bilen için ek bir şey öğrenmeden yazılır.

## Eksileri

- Yalnızca undirected graph'ta çalışır.
- Bağlı olmayan graph'ta yalnızca başladığı parçayı kaplar.
- İki node arasındaki en kısa yolu vermez.

## Tuzaklar

- Önceliğe toplam uzaklığı yazmak. Kod Dijkstra'ya dönüşür ve başka bir tree üretir.
- İki ucu da tree'de olan edge'i eklemek. Cycle oluşur; heap'ten çıkan edge'in ucunu kontrol et.
- Sonunda edge sayısına bakmamak. V − 1'den azsa graph bağlı değildir ve "cevap" eksiktir.
- MST'yi yol tarifi için kullanmak. Toplamı küçültür, tek tek yolları değil.

## Kendini sına

### 10 köyü birbirine bağlayan bir MST'de kaç hat vardır? Bir hat koparsa ne olur?

**9** hat. Tree'de her iki köy arasında tek yol olduğu için herhangi bir hat koptuğunda ağ ikiye ayrılır. Dayanıklılık isteniyorsa MST'nin üstüne bilinçli olarak yedek hatlar eklenir.

### Bütün edge maliyetlerine 10 eklersek MST değişir mi?

Hayır. Her spanning tree tam V − 1 edge içerir, hepsinin toplamı aynı miktarda artar; sıralama bozulmaz. En kısa yollarda ise durum farklıydı, çünkü yolların edge sayısı birbirinden farklıdır.

### Başlangıç node'unu değiştirmek toplam maliyeti değiştirir mi?

Değiştirmez; en küçük toplam tektir. Eşit maliyetli edge'ler varsa seçilen edge'ler farklı olabilir, toplam yine aynıdır.
