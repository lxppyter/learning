# Queue

İlk giren ilk çıkar (FIFO, first in first out). Elemanlar arkaya eklenir (enqueue), önden alınır (dequeue). İyi kurulmuş bir queue'da iki işlem de O(1)'dir.

## Senaryo

Seda bir kargo şirketinin sipariş sisteminde çalışıyor. Siparişler geldikçe bir listeye ekleniyor, depo çalışanları da listenin başından sırayla alıyor.

Liste bir array ve her alımda `shift()` çağrılıyor. Yoğun bir kampanya günü queue'da 200.000 sipariş birikince sistem yavaşlıyor: her `shift()`, geride kalan bütün siparişleri bir sola kaydırıyor.

Seda'nın ihtiyacı, önden çıkarmanın da arkaya eklemek kadar ucuz olduğu bir yapı. Çözüm elemanları kaydırmak yerine **başın yerini** kaydırmak: ring buffer (halka tampon).

## Banka kuyruğu

Queue gündelik hayattaki sıranın ta kendisidir. Yeni gelen en arkaya geçer, gişe en öndekini çağırır. Kimse araya girmez.

| İşlem | Ne yapar | Maliyet |
|---|---|---|
| `enqueue(x)` | x'i arkaya ekler | O(1) |
| `dequeue()` | öndekini çıkarıp döndürür | O(1) |
| `peek()` | öndekine bakar | O(1) |

## Array ile neden olmaz?

Array'in başından silmek, geri kalan her elemanı bir sola kaydırır: O(n). 200.000 siparişlik bir queue'da her alım 200.000 kaydırma demektir. JavaScript'te `shift()`, Python'da `list.pop(0)` bu tuzağa düşer.

## Ring buffer: baş ilerler, elemanlar yerinde kalır

Sabit kapasiteli bir array ve iki sayı tutarız:

- **head**: öndeki elemanın index'i.
- **size**: queue'da kaç eleman var.

Arkaya ekleme `(head + size) % kapasite` yuvasına yazar. Önden çıkarma `head`'deki elemanı alır ve `head`'i bir ilerletir. Sona gelen index `%` sayesinde başa döner, array bir halka gibi kullanılır.

Kapasite 4 olan bir ring buffer:

| İşlem | Array yuvaları [0,1,2,3] | head | size |
|---|---|---|---|
| enqueue A, B, C | A B C · | 0 | 3 |
| dequeue → A | · B C · | 1 | 2 |
| enqueue D | · B C D | 1 | 3 |
| enqueue E | E B C D | 1 | 4 |
| dequeue → B | E · C D | 2 | 3 |

E, 3 numaralı yuvadan sonra başa dönüp 0'a yazıldı. Hiçbir eleman kaymadı.

Halka dolunca [dinamik array](/topics/ds-array/) gibi iki katına büyütülür. Büyütürken elemanlar sırasıyla, **head'den başlayarak** yeni array'in başına kopyalanır.

## Hazır queue'lar

- Python: `collections.deque` (iki uçtan O(1)).
- Go: standart kütüphanede yok; slice ya da ring buffer yazılır, `container/list` de kullanılabilir.
- Rust: `std::collections::VecDeque` tam olarak bir ring buffer'dır.
- TypeScript: hazır yok; `shift()` O(n) olduğu için büyük queue'larda kendi yapını yazarsın.

## Nerede kullanılır

- [BFS](/topics/algo-graph-traversal/): bir graph ya da tree'yi seviye seviye gezmek.
- İş queue'ları: gönderilecek e-postalar, işlenecek siparişler, yazıcı queue'su.
- İşletim sisteminde çalışmayı bekleyen süreçler; ağ cihazlarında bekleyen paketler.
- Akış verisinde tampon: ses ve video oynatıcılar ring buffer kullanır.

## Artıları

- Ekleme ve çıkarma O(1).
- Ring buffer ile bellekte yan yana durur, cache dostudur.
- Sırayı korur: adil işlem sırası doğal olarak gelir.

## Eksileri

- Ortadaki elemanlara erişim ve arama O(n).
- Ring buffer'da index hesabı (`%`) hata yapmaya açıktır.
- Dolunca büyütme anında tek bir ekleme O(n) sürer.

## Tuzaklar

- Array'in `shift()` ya da `pop(0)` işlemini queue sanmak. Küçük girdide fark edilmez, büyük girdide algoritmayı O(n²)'ye çevirir. BFS'te sık görülür.
- Ring buffer'ı büyütürken elemanları index 0'dan kopyalamak. Doğru sıra head'den başlar ve halka boyunca döner.
- Boş queue'dan çıkarmayı kontrol etmemek.

## Kendini sına

### Kapasitesi 5 olan bir ring buffer'da head = 3 ve size = 4. Sıradaki eleman hangi yuvaya yazılır?

`(3 + 4) % 5 = 2`. Elemanlar 3, 4, 0 ve 1 numaralı yuvalarda; sıradaki eleman 2 numaralı yuvaya yazılır ve halka dolar.

### BFS'te queue yerine stack kullansaydık ne olurdu?

Gezinti seviye seviye değil, bir yola girip en derine inerek ilerlerdi: bu DFS'tir. BFS'in "en kısa yolu ilk bulur" özelliği, node'ları keşfedildikleri sırayla işlemesinden gelir ve bu sırayı ancak queue korur.

### Neden `shift()` ile yazılmış bir BFS 1 milyon node'lu graph'ta yavaşlar?

Her `shift()` queue'daki bütün elemanları bir sola kaydırır. Queue büyüdükçe her çıkarma O(n) olur ve toplam iş O(n²)'ye yaklaşır. Head index'i tutan bir queue ya da ring buffer bunu O(n)'e indirir.
