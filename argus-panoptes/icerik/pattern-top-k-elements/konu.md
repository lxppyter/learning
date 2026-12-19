# Top K elements

Çok sayıda eleman içinden en büyük (ya da en sık, en yakın) k tanesini, hepsini sıralamadan bulmak. Püf noktası ters gibi durur: en **büyük** k eleman için k boyutlu bir **min**-[heap](/topics/ds-heap/) tutulur. O(n log k).

## Senaryo

Seda bir müzik uygulamasında "bugünün en çok dinlenen 10 şarkısı" listesini hazırlıyor. 80 milyon şarkı var ve sayılar tek bir makineye akarak geliyor; hepsini belleğe alıp sıralamak mümkün değil.

Yarışma mantığıyla düşünüyor. Elinde 10 kişilik bir finalist listesi var. Yeni gelen şarkının finale girmesi için **finalistlerin en zayıfını** geçmesi yeterli. Geçerse en zayıf elenir, geçemezse kimseye bakmaya gerek yok.

Yani sürekli bilmesi gereken tek şey, listedeki **en küçük** sayı. Bunu en hızlı veren yapı min-heap.

## Adım adım

`[5, 1, 9, 3, 7, 6]`, k = 3. Heap'in root'u en zayıf finalist:

| Gelen | Root ile karşılaştır | Finalistler |
|---|---|---|
| 5 | yer var | {5} |
| 1 | yer var | {1, 5} |
| 9 | yer var | {1, 5, 9} |
| 3 | 3 > 1, 1 elenir | {3, 5, 9} |
| 7 | 7 > 3, 3 elenir | {5, 7, 9} |
| 6 | 6 > 5, 5 elenir | {6, 7, 9} |

Sonuç {6, 7, 9}. Root olan **6** aynı zamanda 3. en büyük elemandır: "k'ıncı en büyük" sorusunun cevabı bedavaya gelir.

## Neden max-heap değil?

Max-heap'in root'u en **güçlü** finalisttir; kimi eleyeceğini söylemez. Bütün elemanları max-heap'e koyup k kez çekmek de doğru sonuç verir, ama o zaman bellekte k değil **n** eleman durur.

## Yöntemleri karşılaştır

| Yöntem | Süre | Bellek | Ne zaman? |
|---|---|---|---|
| Sırala, ilk k'yı al | O(n log n) | O(n) | n küçükse; en basiti |
| k boyutlu heap | O(n log k) | O(k) | k küçük, veri akıyor |
| [Quickselect](/topics/algo-quickselect/) | ortalama O(n) | O(n) | veri bellekte, sıra önemsiz |
| Bucket (kova) | O(n) | O(n) | sıklık gibi, değer en fazla n |

80 milyon eleman ve k = 10 için log k ≈ 3,3; log n ≈ 26.

## En sık geçen k eleman

İki adım:

1. [Hash table](/topics/ds-hashmap/) ile say: O(n).
2. (sayı, eleman) çiftlerini k boyutlu heap'ten geçir.

Sayılar en fazla n olabileceği için ikinci adım heap'siz de yapılabilir: `bucket[s]` = s kez geçen elemanlar. Bucket'ları sondan başa gezip k tane topla: O(n).

## En yakın k nokta

"En küçük" k isteniyorsa her şey aynadaki gibi ters döner: k boyutlu **max**-heap tutulur, root finalistlerin en **uzağıdır**. Uzaklıkları karşılaştırırken karekök almaya gerek yok; x² + y² aynı sırayı verir.

## Nerede kullanılır

- En çok satanlar, gündem başlıkları, en yavaş sorgular.
- Arama motorlarında en ilgili ilk 10 sonucu seçmek.
- Veritabanlarında `ORDER BY … LIMIT k`: PostgreSQL bunu "top-N heapsort" adıyla yapar.
- Öneri sistemlerinde en yakın k neighbor.

## Artıları

- k küçükken sıralamadan çok daha az iş.
- Yalnızca k eleman saklar; akan veride çalışır.
- Parçalara bölünebilir: her makine kendi k'sını bulur, sonra birleştirilir.

## Eksileri

- k, n'e yaklaştıkça üstünlüğü kalmaz.
- Heap içindeki sıra rastgeledir; sıralı liste isteniyorsa sonda k log k'lık bir sıralama daha gerekir.
- "En sık" sorularında önce sayım yapmak O(n) bellek ister.

## Tuzaklar

- En büyük k için max-heap kurmak: yanlış elemanı elersin.
- Önce eklemek, sonra heap k'yı aşınca çıkarmak yerine, root'tan küçük elemanı hiç kontrol etmeden eklemek. Doğru çalışır ama gereksiz iş yapar; önce root'la karşılaştır.
- Eşitlikte hangisinin kalacağını belirtmemek. Aynı sayıda dinlenen iki şarkı her çalıştırmada yer değiştirebilir; ikinci bir ölçüt ekle.
- Makinelerin "en sık 10" listelerini birleştirip genel sonuca ulaştığını sanmak. Bir eleman her makinede 11. olup toplamda 1. olabilir; aynı elemanın hep aynı makineye gitmesi gerekir.

## Kendini sına

### 1 milyar sayıdan en büyük 100'ünü bulurken bellekte kaç sayı tutarsın, en fazla kaç kez heap'e dokunursun?

Bellekte **100** sayı. Her sayı önce root'la karşılaştırılır; yalnızca root'u geçenler heap'e girer. En kötüde her sayı girer (artan sıralı girdi), rastgele sırada ise bu sayı binlerle sınırlıdır.

### Aynı anda hem en büyük 3'ü hem en küçük 3'ü istiyorsun. Ne yaparsın?

Tek geçişte iki heap: en büyükler için 3 boyutlu min-heap, en küçükler için 3 boyutlu max-heap.

### k = n/2 ise heap hâlâ iyi bir seçim mi?

O(n log n) olur, yani sıralamadan bir kazancı kalmaz. Median için quickselect ortalama O(n)'dir; veri akıyorsa [two heaps](/topics/pattern-two-heaps/) gerekir.
