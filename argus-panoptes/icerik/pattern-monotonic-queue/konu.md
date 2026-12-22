# Monotonic queue

Kayan bir pencerenin **en büyüğünü** (ya da en küçüğünü) hep başında tutan bir queue. Pencere ne kadar geniş olursa olsun her adım ortalama O(1).

## Senaryo

Onur bir sunucu paneline "son 60 saniyenin en yüksek latency'si" grafiğini ekliyor. Her saniye yeni bir ölçüm geliyor, en eskisi pencereden düşüyor.

Toplam olsaydı kolaydı: gireni ekle, çıkanı çıkar. Ama en büyük değer geri alınamaz. En büyük pencereden düşünce yerine kimin geçeceğini bilmiyor, 60 değere yeniden bakıyor.

Pencere bir güne çıkınca her saniye 86.400 değere bakmak gerekiyor.

## Fikir: umudu kalmayanı at

Yeni gelen 5 ise, pencerede ondan önce duran 2'nin artık hiç umudu yok: 5 hem daha büyük hem de pencereden **daha geç** çıkacak. 2 bir daha asla en büyük olamaz, atılabilir.

Her yeni elemanda:

1. Arkadan, yeni gelenden küçük ya da ona eşit olanları çıkar.
2. Yeni geleni arkaya koy.
3. Baştaki pencereden düştüyse baştan çıkar.
4. En büyük, **baştakidir**.

`[4, 2, 5, 3, 1, 2]`, pencere 3:

| Gelen | Queue | Pencere | En büyük |
|---|---|---|---|
| 4 | 4 | | |
| 2 | 4, 2 | | |
| 5 | 5 | 4, 2, 5 | **5** |
| 3 | 5, 3 | 2, 5, 3 | **5** |
| 1 | 5, 3, 1 | 5, 3, 1 | **5** |
| 2 | 3, 2 | 3, 1, 2 | **3** |

Son satırda iki şey oldu: 1 umudunu kaybetti, 5'in de süresi doldu.

İki uçtan da çıkarmak gerektiği için deque kullanılır; bu yüzden adı monotonic deque olarak da geçer.

## Neden O(n)?

Her eleman bir kez girer, bir kez çıkar. [Monotonic stack](/topics/pattern-monotonic-stack/) ile aynı hesap; tek farkı baştan da çıkarabilmesi.

[Heap](/topics/ds-heap/) ile de yapılabilir ama O(n log n) sürer ve süresi dolanlar heap'in içinde kalır.

## En küçük için ayrı kod gerekmez

Değerleri **eksi işaretiyle** koyarsan en büyük eksi değer, en küçük değerdir. Kod da aynı sınıfı iki kez kullanıyor.

Bu ikili şu soruyu çözer: "En sıcak ve en soğuk gün arasındaki fark en fazla 2 olan en uzun dönem?" [Sliding window](/topics/pattern-sliding-window/) açılır; fark sınırı aşınca soldan küçültülür.

## Dynamic programming'i hızlandırmak

`f(i) = değer(i) + son k cevabın en büyüğü` gibi bir kuralda her adım k değere bakar. Bu k değer kayan bir penceredir; monotonic queue ile O(n · k) iş O(n) olur.

## Nerede kullanılır

- İzleme panellerinde kayan en yüksek ve en düşük değer.
- Borsada "son 20 günün zirvesi" göstergeleri.
- Görüntü işlemede en büyük ve en küçük filtreleri.

## Artıları

- Pencere boyundan bağımsız, toplam O(n).
- Akan veriyle çalışır.
- En büyük her an O(1)'de elde.

## Eksileri

- Yalnızca pencere **ileri** kayıyorsa çalışır.
- En büyük ve en küçük dışında, ortanca gibi değerleri veremez.
- O(k) ek bellek.

## Tuzaklar

- Yalnızca değeri saklamak. Süresinin dolduğunu anlamak için index de gerekir.
- Pencere dolmadan sonuç yazmak. İlk sonuç `k − 1`'inci index'tedir.
- JavaScript'te baştan `shift()` ile çıkarmak. Büyük array'lerde her çağrı O(n) olabilir; baştaki yeri bir sayaçla tut.
- Baştakini çıkarırken değere bakmak. Ölçüt **index**'tir: pencerenin dışında mı?

## Kendini sına

### `[1, 2, 3, 4, 5]` gelirken queue'da en fazla kaç eleman durur?

Bir. Her gelen, öncekilerin hepsini atar. Azalan bir listede ise pencere boyu kadar eleman durur.

### Pencere boyu 1 olursa ne olur?

Her pencere tek elemandır; sonuç listenin kendisidir. Kod özel bir durum istemeden çalışır.

### Pencerenin toplamı sorulsaydı bu yapı gerekir miydi?

Hayır. Toplam geri alınabilir: gireni ekler, çıkanı çıkarırsın. Monotonic queue, çıkarma işlemi **olmayan** en büyük ve en küçük için vardır.
