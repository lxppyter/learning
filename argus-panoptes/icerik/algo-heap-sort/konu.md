# Heap sort

Array'i önce bir max-[heap](/topics/ds-heap/)'e çevir, sonra en büyüğü sürekli sona taşı. En kötü durumda bile O(n log n) sürer ve ek bellek kullanmaz.

## Senaryo

Baran bir kalp pilinin yazılımında çalışıyor. Cihaz her saniye 500 ölçümü sıralamak zorunda. Bellek çok az ve süre **her seferinde** tutmalı; "ortalamada hızlı" kabul edilmiyor.

- [Quick sort](/topics/algo-quick-sort/) hızlı, ama en kötü durumu O(n²).
- [Merge sort](/topics/algo-merge-sort/) garantili, ama O(n) ek bellek istiyor.

Baran'ın aradığı algoritma ikisinin eksiğini kapatmalı: garantili süre **ve** ek belleksiz. [Selection sort](/topics/algo-selection-sort/)'un "en büyüğü seç, sona koy" fikrini hatırlıyor. Yavaş olan kısım seçmekti. Peki ya en büyük eleman hep elinin altında dursa?

## İki aşama

**1. Heap kur.** Son parent'tan başa doğru her elemanı yerine indir (sift down). Toplam O(n).

**2. Boşalt.** Root en büyüktür. Root'u heap'in son elemanıyla değiştir; en büyük artık yerindedir. Heap'i bir küçült ve yeni root'u aşağı indir. n kez tekrarla.

Heap ile sıralı kısım **aynı array'de** yan yana durur:

```
[ ---- heap ---- | -- sıralı -- ]
   küçülür →        ← büyür
```

## Adım adım: [4, 10, 3, 5, 1]

Heap kurulduktan sonra: `[10, 5, 3, 4, 1]`.

| Adım | Root sona gider | Aşağı indirmeden sonra heap | Sıralı kısım |
|---|---|---|---|
| 1 | 10 ↔ 1 | [5, 4, 3, 1] | [10] |
| 2 | 5 ↔ 1 | [4, 1, 3] | [5, 10] |
| 3 | 4 ↔ 3 | [3, 1] | [4, 5, 10] |
| 4 | 3 ↔ 1 | [1] | [3, 4, 5, 10] |

Sonuç: `[1, 3, 4, 5, 10]`.

## Neden max-heap?

Küçükten büyüğe sıralamak için **en büyük** eleman lazım, çünkü yerini bildiğimiz boşalan yuva her zaman sondadır. Min-heap kullansaydık en küçük başa gelirdi, ama baş aynı zamanda heap'in root'udur; heap bozulurdu.

## Garantili ama çoğu zaman daha yavaş

Heap sort her girdide yaklaşık n log n adım atar. Yine de bellekteki sayılarda quick sort genellikle daha hızlıdır. Sebep adım sayısı değil **bellek erişimi**: heap'te i'den 2i'ye atlanır, yani array'in uzak yerlerine gidilir ve cache'ten yararlanılamaz. Quick sort array'i baştan sona tarar.

Bu yüzden heap sort bugün en çok **sigorta** olarak kullanılır: introsort, quick sort ile başlar ve recursion fazla derinleşirse heap sort'a geçer. Ortalamada quick sort hızı, en kötüde heap sort garantisi.

## Nerede kullanılır

- Introsort ve pdqsort içinde en kötü durum sigortası (C++ `std::sort`, Go `slices.Sort`).
- Belleğin az, süre garantisinin zorunlu olduğu gömülü sistemler.
- Yalnızca ilk k büyük elemanın gerektiği durumlar: boşaltmayı k adımda kes, O(n + k log n).

## Artıları

- En kötü durumda O(n log n).
- O(1) ek bellek.
- Kötü niyetli girdiyle yavaşlatılamaz.

## Eksileri

- Stable değildir.
- Cache dostu değildir; ortalamada quick sort'tan yavaştır.
- Neredeyse sıralı array'den yararlanamaz.

## Tuzaklar

- Aşağı indirirken heap'in **güncel** boyutu yerine array'in boyunu kullanmak. Sıralı kısım yeniden heap'e karışır.
- Küçükten büyüğe sıralamak için min-heap kurmak.
- Kurulumu baştan sona doğru yapmak. Aşağı indirme, child'ların zaten heap olmasını ister; bu yüzden son parent'tan (`n/2 − 1`) başa gidilir.

## Kendini sına

### Heap kurmak O(n), boşaltmak O(n log n) ise toplam neden O(n log n)?

Toplamda büyük olan terim belirleyicidir: n + n log n → O(n log n). Kurulumu O(n)'e indirmek sabiti küçültür, sınıfı değiştirmez.

### [5, 5] array'inde heap sort'un kararsızlığı görünür mü? Nasıl bir veriyle görünür?

Sayılar ayırt edilemediği için görünmez. Yanında başka bilgi taşıyan kayıtlarda görünür: (5, "önce gelen") ve (5, "sonra gelen"). Root sona taşınırken önce gelen kayıt sona gider ve ikisinin sırası tersine döner.

### 10 milyon sayıdan en büyük 100'ünü istiyorsun. Bütün array'i heap sort ile sıralamalı mısın?

Hayır. Heap'i kurup yalnızca 100 kez boşaltmak yeterli: O(n + 100 log n). Ya da 100 elemanlı bir min-heap ile tek geçiş yapılır; bkz. [top K elements](/topics/pattern-top-k-elements/). İkincisi veriyi bütünüyle bellekte tutmayı da gerektirmez.
