# Two heaps

Sürekli yeni eleman gelen bir akışta **ortancayı** (median) her an hazır tutmak. Elemanların küçük yarısı bir max-[heap](/topics/ds-heap/)'te, büyük yarısı bir min-heap'te durur; ortanca iki kökten okunur. Ekleme O(log n), sorgu O(1).

## Senaryo

Murat bir teslimat uygulamasında "şu anki tipik teslimat süresi"ni gösteriyor. Ortalamayı kullanmış, ama kaza yüzünden 6 saat süren tek bir teslimat ortalamayı fırlatıyor. Ortanca böyle uç değerlerden etkilenmez: yarısı daha kısa, yarısı daha uzun sürmüş.

Sorun şu: ortanca sıralı veri ister ve her saniye onlarca yeni süre geliyor. Her seferinde baştan sıralamak pahalı.

Murat'ın fark ettiği şey, sıralı listenin **tamamına** ihtiyacı olmadığı. Yalnızca tam ortadaki bir ya da iki değeri bilmesi gerekiyor. Ortanın solundaki ve sağındaki elemanların kendi içindeki sırası önemsiz.

## İki yarı, iki kök

```
   küçük yarı (max-heap)      büyük yarı (min-heap)
      [ ... 12, 15, 18 ]  |  [ 21, 24, 30 ... ]
                     ↑          ↑
               en büyüğü      en küçüğü
```

- **Eleman sayısı çift:** ortanca, iki kökün ortalaması.
- **Tek:** fazladan elemanı tutan tarafın kökü. Bu derste onu hep küçük yarıda tutuyoruz.

İki kural korunur:

1. Küçük yarıdaki her eleman, büyük yarıdakilerden küçük ya da eşittir.
2. Boyutlar eşittir ya da küçük yarı bir fazladır.

## Ekleme: önce oraya, sonra buraya

Yeni elemanın hangi yarıya ait olduğunu düşünmek yerine ikisinden de geçir:

1. Küçük yarıya ekle.
2. Küçük yarının en büyüğünü büyük yarıya taşı. (Kural 1 artık kesin doğru.)
3. Büyük yarı kalabalıklaştıysa en küçüğünü küçük yarıya geri al. (Kural 2 sağlandı.)

Gelen süreler: 5, 15, 1, 3.

| Gelen | Küçük yarı | Büyük yarı | Ortanca |
|---|---|---|---|
| 5 | {5} | {} | 5 |
| 15 | {5} | {15} | 10 |
| 1 | {1, 5} | {15} | 5 |
| 3 | {1, 3} | {5, 15} | 4 |

## Başka yollar

| Yöntem | Ekleme | Ortanca |
|---|---|---|
| Her seferinde sırala | O(1) ekle | O(n log n) |
| Sıralı array'e yerleştir | O(n) kaydırma | O(1) |
| **İki heap** | O(log n) | O(1) |
| Dengeli ağaç, eleman sayısı tutan | O(log n) | O(log n), her yüzdelik |

Sıralı array küçük listelerde şaşırtıcı derecede iyidir: kaydırma bellekte çok hızlıdır.

## Ortancadan fazlası

Boyut oranını değiştirirsen başka yüzdelikler elde edersin. Küçük yarı elemanların %95'ini tutarsa kökü **p95**'tir: isteklerin %95'i bu süreden kısa.

Kayan pencerede ortanca (son 1.000 teslimat) ise eski elemanların silinmesini ister. Heap'te ortadan silmek pahalı olduğu için "silindi" diye işaretlenir ve köke geldiğinde atılır (lazy deletion).

## Nerede kullanılır

- Canlı ölçümlerde ortanca gecikme ve süre.
- Fiyat akışlarında uç değerlerden etkilenmeyen "tipik fiyat".
- Görüntü ve sinyal işlemede gürültü temizleyen median filter.
- İş planlamada "başlayabilecekler" ve "en kazançlısı" gibi iki ayrı öncelik gereken sorular.

## Artıları

- Ortanca her an O(1).
- Ekleme O(log n), bütün veriyi yeniden sıralamaz.
- Aynı düzen istenen herhangi bir yüzdeliğe uyarlanır.

## Eksileri

- Bütün elemanları saklar: O(n) bellek. Milyarlarca ölçümde yaklaşık yöntemler (t-digest gibi) kullanılır.
- Eleman silmek zahmetlidir.
- Yalnızca baştan belirlenen tek bir yüzdeliği verir.

## Tuzaklar

- Yeni elemanı yalnızca boyuta bakarak bir yarıya koymak. Büyük bir değer küçük yarıya düşer ve kural 1 bozulur.
- Ortalamada tam sayı bölmesi. (2 + 3) / 2 birçok dilde 2 verir; doğrusu 2,5.
- Max-heap için işaret çevirirken geri çevirmeyi unutmak. Python'un `heapq`'sunda sayı **eksi** olarak saklanır.
- Veri gelmeden ortanca sormak. Boş durumu açıkça ele al.

## Kendini sına

### Sırayla 2, 9, 4 gelirse her adımda ortanca nedir?

2 → **2**. {2}, {9} → (2 + 9) / 2 = **5,5**. {2, 4}, {9} → **4**.

### Değerler 0 ile 100 arasında tam sayıysa daha basit bir çözüm var mı?

Evet: 101 elemanlı bir sayaç dizisi. Ekleme O(1). Ortanca için baştan sayarak toplamın yarısına ulaşılan yeri bul: en fazla 101 adım. Bellek de veri sayısından bağımsızdır.

### Uç değer ortalamayı bozarken ortancayı neden bozmaz?

Ortanca değerlerin **büyüklüğüne** değil sıradaki yerine bakar. En uzun teslimatın 2 saat ya da 6 saat olması ortadaki elemanı değiştirmez. Ortalamada ise fark olduğu gibi toplama girer.
