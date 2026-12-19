# Grid DP

Bir ızgarada köşeden köşeye giden yolları **tek tek gezmeden** saymak ya da en ucuzunu bulmak. Her hücrenin cevabı yalnızca üstündeki ve solundaki hücreden gelir; tablo satır satır dolar ve iş O(satır · sütun)'da biter.

## Senaryo

Tuna bir depodaki taşıma robotunu programlıyor. Robot sol üst köşeden sağ alt köşeye gidiyor ve yalnızca **sağa** ya da **aşağı** ilerleyebiliyor. Her karenin bir pil maliyeti var:

| maliyet | 0 | 1 | 2 |
|---|---|---|---|
| **0** | 1 | 3 | 1 |
| **1** | 1 | 5 | 1 |
| **2** | 4 | 2 | 1 |

Tuna önce robota "her adımda ucuz olan kareye git" diyor. Robot 1 → 1 → 4 → 2 → 1 yolunu seçiyor: **9** birim pil. Oysa üst kenardan giden 1 → 3 → 1 → 1 → 1 yolu yalnızca **7** birim.

İlk adımda ucuz görünen kare, robotu pahalı bir köşeye sokmuş.

## Bir hücreye nereden gelinir?

Robot yalnızca sağa ve aşağı gittiği için bir hücreye en çok iki yerden gelinir: **üstten** ya da **soldan**. Hücrenin kendi maliyetini nasılsa ödeyeceğiz; tek karar, hangisinden gelmenin daha ucuz olduğu.

- **Durum:** f(r, c) = (r, c) hücresine varmanın en düşük maliyeti.
- **Geçiş:** f(r, c) = maliyet(r, c) + min(f(r−1, c), f(r, c−1)).
- **Başlangıç:** f(0, 0) = maliyet(0, 0). İlk satıra yalnızca soldan, ilk sütuna yalnızca üstten gelinir.
- **Cevap:** sağ alt köşe.

Satır satır, soldan sağa doldurunca gereken iki hücre hep hazır olur:

| f | 0 | 1 | 2 |
|---|---|---|---|
| **0** | 1 | 4 | 5 |
| **1** | 2 | 7 | 6 |
| **2** | 6 | 8 | **7** |

## Yolun kendisini bulmak

Tablo yalnızca maliyeti söyler. Yol için sağ alt köşeden **geriye** yürürüz: her adımda üstteki ve soldaki hücreden küçük olanına geçeriz.

7'nin üstünde 6, solunda 8 var: yukarı. 6'nın üstünde 5, solunda 7 var: yukarı. Artık ilk satırdayız, geriye kalan yol sola. Tersine çevirince: sağ, sağ, aşağı, aşağı.

## Yol saymak

"Kaç farklı yol var?" sorusunda tablo aynı, yalnızca işlem değişir: iki seçenekten küçüğünü almak yerine ikisini **toplarız**.

| | 0 | 1 | 2 |
|---|---|---|---|
| **0** | 1 | 1 | 1 |
| **1** | 1 | 2 | 3 |
| **2** | 1 | 3 | **6** |

Bir karede engel varsa oradan yol geçmez; o hücreye 0 yazılır. 3 × 3 ızgaranın ortası kapalıysa 6 yoldan yalnızca 2'si kalır.

## Tek satır bellek yeter

f(r, c) yalnızca bir üst satıra bakar. O yüzden tek bir satır tutup üzerine yazabiliriz: `row[c]` güncellenmeden önce **üstteki** değeri, `row[c−1]` ise az önce hesaplanan **soldaki** değeri taşır. Alan O(satır · sütun)'dan O(sütun)'a iner.

Bedeli var: geriye yürüyecek tablo kalmadığı için yolun kendisi artık bulunamaz.

## Ne zaman yetmez?

Bu yöntem, hücreleri doldurmak için geçerli bir **sıra** olmasına dayanır. Robot yukarı ve sola da gidebilseydi iki hücre birbirini beklerdi ve böyle bir sıra kalmazdı. O zaman ızgara ağırlıklı bir graph'tır ve [Dijkstra](/topics/algo-dijkstra/) gerekir. Bütün maliyetler eşitse [BFS](/topics/algo-graph-traversal/) yeter.

## Nerede kullanılır

- İçeriğe duyarlı görüntü küçültme (seam carving): resimden en az göze batan piksel hattını silmek.
- Yalnızca ileri giden süreçlerde en ucuz planı bulmak: üretim bandı, depo rotası.
- İki diziyi karşılaştıran yöntemlerin temeli: [longest common subsequence](/topics/algo-dp-lcs/) de bir ızgara doldurur.

## Artıları

- Üstel sayıda yolu tek geçişte özetler.
- Aynı iskelet toplama, en küçük ve en büyük sorularında çalışır.
- Yalnızca değer gerekiyorsa bir satır bellek yeter.

## Eksileri

- Hareket yönleri kısıtlı olmalı; dört yöne gidilebiliyorsa çalışmaz.
- Yolun kendisi isteniyorsa tablonun tamamı bellekte durmalı.

## Tuzaklar

- İlk satır ve sütunu diğerleri gibi hesaplamak. Olmayan bir komşuya bakılır; ya ayrı doldur ya da kenarı "ulaşılamaz" say.
- Engelli sorularda ilk satırın tamamına 1 yazmak. Engelden **sonraki** hücrelere de ulaşılamaz, onlar 0 olmalı.
- Başlangıç karesinin kapalı olabileceğini unutmak. O zaman cevap 0'dır.
- Her adımda ucuz komşuyu seçmek. Bu [greedy](/topics/pattern-greedy/) bir kuraldır ve senaryodaki gibi yanılır.

## Kendini sına

### 2 satır 3 sütunluk engelsiz bir ızgarada kaç yol vardır?

İlk satır 1, 1, 1. İkinci satır 1, 2, 3. Cevap **3**: tek aşağı adım üç sütundan birinde atılır.

### Engel yoksa yol sayısını tablo kurmadan bulabilir misin?

Evet. m × n ızgarada toplam m + n − 2 adım atılır ve bunların m − 1'i aşağıdır. Cevap, hangi adımların aşağı olacağını seçme sayısıdır ([combinatorics](/topics/base-combinatorics/)): C(m + n − 2, m − 1). 3 × 3 için C(4, 2) = 6. Engel girince formül bozulur, tablo çalışmaya devam eder.

### Robot çapraz da (sağ alt) gidebilseydi ne değişirdi?

Geçişe üçüncü bir seçenek eklenir: f(r−1, c−1). Doldurma sırası aynı kalır, çünkü çapraz komşu da önceden hesaplanmıştır. Tek satır bellekle yazıyorsan o değeri üzerine yazılmadan önce ayrı bir değişkende saklaman gerekir.
