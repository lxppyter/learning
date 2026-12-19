# Doubly linked list

Her node'un hem sonrakini hem öncekini bildiği linked list. İki uçtan da O(1) ekleme ve silme yapılır; elindeki bir node'u listeden O(1)'de çıkarabilirsin.

## Senaryo

Zeynep bir metin editörünün "geri al / yinele" geçmişini yazıyor. Kullanıcı geçmişte ileri geri gidiyor, en eski kayıtlar sınır aşılınca baştan atılıyor, yeni kayıtlar sona ekleniyor.

Önce [tek yönlü linked list](/topics/ds-linked-list/) denedi ve takıldı: "geri" gitmek için bir önceki node'u bilmesi gerekiyordu, ama node'lar yalnızca ileriyi gösteriyordu. Her geri adımında baştan yürümek zorunda kalıyordu.

Çözüm, her node'a ikinci bir ok eklemek oldu: `prev`. Artık her kayıt hem öncekini hem sonrakini biliyor ve iki yönde de tek adımda gidiliyor.

## Yapı

```
null ← [prev | A | next] ⇄ [prev | B | next] ⇄ [prev | C | next] → null
            head                                       tail
```

Her node iki işaretçi taşır. Bunun bedeli eleman başına bir işaretçi daha fazla bellek ve her ekleme ve silmede dört işaretçiyi doğru güncelleme zorunluluğudur.

## Sentinel node'larla sadeleştirmek

Boş liste, tek elemanlı liste, baştaki ya da sondaki node gibi özel durumlar kodu çabucak karmaşıklaştırır. Klasik hile, iki **sentinel** (bekçi) node kullanmaktır: hiçbir değer taşımayan sabit bir baş ve son.

```
[HEAD] ⇄ A ⇄ B ⇄ C ⇄ [TAIL]
```

Liste boşken `HEAD.next = TAIL` ve `TAIL.prev = HEAD`'dir. Gerçek her node'un hem öncesi hem sonrası her zaman vardır, bu yüzden "null mı?" kontrolüne hiç gerek kalmaz.

## Bir node'u O(1)'de çıkarmak

Elinde `x` node'u varsa:

```
x.prev.next = x.next
x.next.prev = x.prev
```

İki satır. Baştan yürümek yok, çünkü `x` öncekini zaten biliyor. Tek yönlü listede bu işlem O(n)'di. Doubly linked list'in var olma sebebi tam olarak budur.

## Araya ekleme: dört işaretçi

`a` ile `b` arasına `x` eklemek:

| Sıra | Atama | Anlamı |
|---|---|---|
| 1 | `x.prev = a` | x geriye a'yı gösterir |
| 2 | `x.next = b` | x ileriye b'yi gösterir |
| 3 | `a.next = x` | a artık x'e bakar |
| 4 | `b.prev = x` | b artık x'e bakar |

Sıralama önemlidir: önce yeni node'un oklarını kur, sonra komşuları ona çevir. Tersini yaparsan `b`'ye olan bağlantıyı kaybedebilirsin.

## İşlemlerin maliyeti

| İşlem | Tek yönlü | Çift yönlü |
|---|---|---|
| Başa ekleme, baştan silme | O(1) | O(1) |
| Sona ekleme | O(1) (tail ile) | O(1) |
| Sondan silme | O(n) | O(1) |
| Elindeki node'u silme | O(n) | O(1) |
| Geriye doğru dolaşma | yapılamaz | O(n) |

## Nerede kullanılır

- [LRU cache](/topics/ds-lru-cache/): en son kullanılanı öne taşımak ve en eskiyi sondan atmak için.
- Tarayıcı geçmişi, editörlerde geri al ve yinele.
- Deque (iki uçlu kuyruk): iki uçtan da O(1) ekleme ve çıkarma.
- Java'nın `LinkedList`'i ve Python'un `collections.deque`'su (blok blok bağlı bir yapı) bu fikri kullanır.

## Artıları

- İki uçtan O(1) ekleme ve silme.
- Elindeki node'u O(1)'de silme ya da taşıma.
- İki yönde dolaşma.

## Eksileri

- Node başına iki işaretçi: tek yönlüden daha fazla bellek.
- Her işlemde dört işaretçiyi doğru güncellemek gerekir; hata yapmak kolaydır.
- Index ile erişim yine O(n); cache dostu değil.

## Tuzaklar

- Silerken yalnızca bir yönü güncellemek. `x.prev.next`'i düzeltip `x.next.prev`'i unutursan liste ileri doğru doğru, geri doğru bozuk görünür. Testte iki yönde de dolaş.
- Sentinel kullanmadan yazarken baş ve son durumlarını ayrı ayrı ele almayı unutmak; boş listeye ilk elemanı eklemek en sık hata kaynağıdır.
- Çıkarılan node'un `prev` ve `next`'ini temizlemeyi unutmak. Aynı node'u yanlışlıkla iki kez çıkarırsan komşuları bozarsın.

## Kendini sına

### Doubly linked list'te sondan silme neden O(1), tek yönlüde neden O(n)?

Sondan silerken tail'i bir öncekine taşımak gerekir. Doubly linked list'te `tail.prev` bu node'u doğrudan verir. Tek yönlü listede node'lar öncekini bilmediği için sondan bir önceki node baştan yürünerek bulunur.

### LRU cache neden hash map'in yanında doubly linked list kullanır, tek yönlü değil?

Hash map, anahtardan node'a O(1)'de ulaştırır. O node'u listenin ortasından çıkarıp öne taşımak için önceki node'u bilmek gerekir. Tek yönlü listede bu O(n) olurdu. Doubly linked list'te `prev` işaretçisi sayesinde çıkarma O(1)'dir.

### Sentinel node'lar hangi özel durumları ortadan kaldırır?

Boş liste, ilk elemanı ekleme, baştaki ya da sondaki node'u silme. Gerçek her node'un önünde ve arkasında her zaman bir node bulunduğu için `null` kontrolleri ve "head'i de güncelle" dalları kalkar.
