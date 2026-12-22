# Array

Elemanları bellekte yan yana duran, her birine sırasıyla (index) anında ulaşılan liste. Dinamik array, dolunca kendini iki katı büyüklükte bir yere taşıyarak sınırsız büyüyormuş gibi davranır.

## Senaryo

Elif bir sınav uygulaması yazıyor ve öğrencilerin puanlarını bir listede tutuyor. Liste kullanıcı ekledikçe büyüyor: 10 öğrenci, 100 öğrenci, sonra bir okulun tamamı, 50.000 öğrenci.

Ekip arkadaşı Mert bir gün endişeyle geliyor: "Her `push` çağrısında liste yeni bir yere taşınıyorsa 50.000 eleman eklemek 50.000 kere kopyalamak demek. Uygulama sürünür."

Elif listeyi kendisi yazmaya karar veriyor ki içinde ne olduğunu görsün. Cevap Mert'in korktuğundan çok daha iyi çıkıyor: taşıma ara sıra oluyor ve eklenen her elemana düşen ortalama maliyet sabit kalıyor.

## Bellekte nasıl durur?

Array, aynı boyuttaki elemanları bellekte **art arda** dizer. İlk elemanın adresi biliniyorsa i'inci elemanın adresi tek bir çarpma ve toplamayla bulunur:

```
adres(i) = başlangıç + i × eleman_boyutu
```

Bu yüzden `a[0]` ile `a[49999]` aynı sürede okunur: **O(1)**. Array'i baştan saymaya gerek yoktur. Bu özelliğe random access (rastgele erişim) denir ve array'i bu kadar değerli yapan şey budur.

Yan yana durmanın ikinci bir faydası daha var: işlemci belleği tek tek bayt değil, 64 baytlık bloklar hâlinde okur. Bir elemanı okuduğunda yanındakiler de cache'e (önbelleğe) gelir. Array üzerinde sırayla dolaşmak bu yüzden pratikte çok hızlıdır.

## Statik ve dinamik array

Statik array'in boyutu oluşturulurken sabitlenir. C'deki `int puanlar[100]` gibi. 101'inci elemana yer yoktur.

Dinamik array (Python'da `list`, Java'da `ArrayList`, Go'da slice, Rust'ta `Vec`, JavaScript'te `Array`) altta yine statik bir array kullanır ama iki sayı tutar:

- **length**: şu an kaç eleman var.
- **capacity**: alttaki array'de kaç elemanlık yer var.

`length < capacity` olduğu sürece ekleme, sıradaki boş yuvaya yazmaktan ibarettir. Doluyken ekleme gelirse:

1. Kapasitesi **iki katı** olan yeni bir array ayrılır.
2. Eski elemanların hepsi yeni array'e kopyalanır.
3. Eski array bırakılır, yeni eleman yazılır.

## Adım adım: kapasite 2'den başlayan bir array

| İşlem | length | capacity | Kopyalanan eleman |
|---|---|---|---|
| push(A) | 1 | 2 | 0 |
| push(B) | 2 | 2 | 0 |
| push(C) | 3 | 4 | 2 (A, B) |
| push(D) | 4 | 4 | 0 |
| push(E) | 5 | 8 | 4 |
| push(F), push(G), push(H) | 8 | 8 | 0 |
| push(I) | 9 | 16 | 8 |

9 ekleme yaptık ve toplam 2 + 4 + 8 = 14 kopyalama oldu. Taşımalar her seferinde iki kat seyrekleşiyor.

## Neden ortalama O(1)?

n eleman eklerken kopyalama sayısı en fazla 1 + 2 + 4 + … + n'dir. Bu toplam **2n'den küçüktür**. Yani n ekleme için toplam iş en fazla n (yazma) + 2n (kopyalama) = 3n olur ve eleman başına **sabit** bir maliyet düşer.

Bu hesaba amortized analysis (ortalaması alınmış analiz) denir: tek bir `push` bazen O(n) sürer, ama uzun bir array işlemin ortalaması O(1)'dir. Elif'in 50.000 öğrencisi için yaklaşık 16 taşıma olur, 50.000 değil.

> Büyüme oranı neden iki kat? Sabit miktarda büyüseydik (her seferinde +10 yer), kopyalama toplamı n²/20 civarına çıkar ve ekleme ortalamada O(n) olurdu. Oranla büyümek şarttır. Bazı diller 1,5 kat kullanır: daha az boş yer bırakır, biraz daha sık taşır.

## Ortaya ekleme ve silme

Array'in zayıf noktası ortası. `i` konumuna eleman eklemek için `i`'den sonraki **bütün** elemanlar bir sağa kaydırılmalıdır. 50.000 elemanlı listenin başına eklemek 50.000 kaydırma demektir: **O(n)**. Silmede de aynı şey sola doğru olur.

Sona ekleme ve sondan silme ise kaydırma gerektirmez. Bu yüzden array, stack olarak kullanılmaya çok uygundur.

## İşlemlerin maliyeti

| İşlem | Maliyet |
|---|---|
| `a[i]` okuma ve yazma | O(1) |
| Sona ekleme (`push`) | Ortalama O(1), en kötü O(n) |
| Sondan silme (`pop`) | O(1) |
| Başa ya da ortaya ekleme, silme | O(n) |
| Değere göre arama (sıralı değilse) | O(n) |

## Nerede kullanılır

- Neredeyse her programın temel listesi: dillerin `list`, `Vec`, `ArrayList`, slice tipleri.
- Görüntüler ve ses: pikseller ve örnekler büyük, düz array'lerde tutulur.
- Başka data structure'ların altında: [heap](/topics/ds-heap/), hash table, stack hep array üstüne kurulur.
- Sıralı veride [binary search](/topics/algo-binary-search/) yapmak için.

## Artıları

- Index ile erişim O(1).
- Elemanlar yan yana olduğu için cache dostu; sırayla dolaşmak çok hızlı.
- Ek bellek yükü az: eleman başına pointer (işaretçi) tutmaz.

## Eksileri

- Başa ya da ortaya ekleme ve silme O(n).
- Taşıma anında tek bir `push` O(n) sürer; gerçek zamanlı sistemlerde bu ani gecikme sorun olabilir.
- Kapasitenin bir kısmı boş durur; iki kat büyümede bellek en kötü durumda gerekenin iki katıdır.

## Tuzaklar

- Döngü içinde listenin **başına** eklemek (`unshift`, `insert(0, x)`) her seferinde bütün elemanları kaydırır. n eleman için toplam O(n²) olur. Ya sona ekleyip en sonda ters çevir ya da [queue](/topics/ds-queue/) kullan.
- "Ekleme O(1)" cümlesi **ortalama** içindir. Tek bir eklemenin her zaman hızlı olduğunu söylemez.
- Eleman sayısını önceden biliyorsan kapasiteyi baştan ayır (`make([]int, 0, n)`, `Vec::with_capacity(n)`). Gereksiz taşımaların hepsi ortadan kalkar.
- Bir array üzerinde dolaşırken aynı array'den eleman silmek index'leri kaydırır ve eleman atlarsın. Silinecekleri ayrı topla ya da sondan başa doğru dolaş.

## Kendini sına

### Kapasite 1'den başlayan dinamik array'e 17 eleman eklenirse kaç kez taşınır ve toplam kaç eleman kopyalanır?

Kapasite 1 → 2 → 4 → 8 → 16 → 32 olur: **5 taşıma**. Kopyalanan eleman sayısı 1 + 2 + 4 + 8 + 16 = **31**. 17 ekleme için 31 kopyalama, yani ekleme başına 2'den az. Amortized O(1) budur.

### Neden bağlı liste değil de array'de `a[i]` O(1)?

Array'de elemanlar yan yana ve aynı boyutta olduğu için adres `başlangıç + i × boyut` ile hesaplanır. [Linked list](/topics/ds-linked-list/)'te elemanlar bellekte dağınıktır; i'inci elemana gitmek için baştan i tane pointer izlemek gerekir, bu da O(n) eder.

### Büyüme oranını 2 yerine sabit +100 yapsak ne olur?

n eleman için yaklaşık n/100 taşıma olur ve her taşıma o anki bütün elemanları kopyalar. Toplam kopyalama 100 + 200 + … + n ≈ n²/200 eder. Ekleme başına ortalama maliyet O(n)'e çıkar. Oranla büyümek, sabit miktarla büyümekten bu yüzden üstündür.
