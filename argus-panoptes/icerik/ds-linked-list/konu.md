# Linked list

Her elemanın (node) bir değer ve bir sonraki elemanın adresini tuttuğu zincir. Başa ekleme ve silme O(1)'dir, ama i'inci elemana ulaşmak için zinciri baştan izlemek gerekir.

## Senaryo

Can bir müzik uygulamasında çalma sırasını yazıyor. Kullanıcılar sürekli "bunu sıradaki yap" diyerek şarkıları **en öne** ekliyor ve çalan şarkı **baştan** çıkıyor.

İlk sürümde sırayı bir [array](/topics/ds-array/) olarak tutmuştu. Sıra 10.000 şarkıya çıkınca her "öne ekle" komutu 10.000 elemanı bir sağa kaydırmaya başladı.

Can çözümü şarkıları zincir gibi birbirine bağlamakta buluyor: her şarkı yalnızca kendinden sonrakini biliyor. Öne eklemek artık yeni şarkıya "senden sonra eski ilk şarkı gelir" demekten ibaret. Kimse kaymıyor.

## Node ve zincir

Linked list'in yapı taşı node (düğüm) denen küçük bir kutudur:

```
[ değer | next ] → [ değer | next ] → [ değer | next ] → null
   head                                     tail
```

- **head**: zincirin ilk node'u. Listeye giriş kapısıdır.
- **next**: bir sonraki node'un adresi. Son node'da `null`'dır.
- **tail**: son node. Tutmak zorunlu değil, ama sona eklemeyi O(1) yapar.

Array'in aksine node'lar bellekte yan yana durmaz. Her biri ayrı bir yerde ayrılır ve aralarındaki tek bağ `next` işaretçisidir (pointer).

## Başa ekleme: iki satır

```
yeni.next = head
head = yeni
```

Liste ne kadar uzun olursa olsun iki işaretçi değişir: **O(1)**. Baştan silme de aynı şekilde tek atamadır: `head = head.next`.

## Ortadaki bir node'u silmek

Değeri 7 olan node'u silmek için onu **önceki** node'dan koparmak gerekir:

```
önceki → [7] → sonraki      önce
önceki ──────→ sonraki      sonra: önceki.next = önceki.next.next
```

Kopma işlemi O(1)'dir, ama 7'yi bulmak için baştan yürümek gerekir. Bu yüzden "değere göre silme" toplamda **O(n)** eder. Elinde zaten önceki node varsa silme O(1)'dir.

## Adım adım: listeyi ters çevirmek

Mülakatların en sevdiği soru. Üç işaretçiyle yapılır: `prev`, `cur`, `next`. Her adımda `cur`'un okunu geriye çevirip ilerleriz.

| Adım | prev | cur | Yapılan |
|---|---|---|---|
| Başlangıç | null | 1 | 1 → 2 → 3 |
| 1 | 1 | 2 | 1'in oku null'a döndü |
| 2 | 2 | 3 | 2'nin oku 1'e döndü |
| 3 | 3 | null | 3'ün oku 2'ye döndü; yeni head 3 |

Sonuç: 3 → 2 → 1. Her node bir kez ziyaret edilir, ek bellek kullanılmaz: zaman O(n), alan O(1).

> Okunu çevirmeden önce `next`'i bir değişkende saklamak şarttır. Saklamazsan `cur.next = prev` yazdığın anda zincirin geri kalanını kaybedersin.

## İşlemlerin maliyeti

| İşlem | Linked list | Array |
|---|---|---|
| i'inci elemana erişim | O(n) | O(1) |
| Başa ekleme, baştan silme | O(1) | O(n) |
| Sona ekleme (tail tutuluyorsa) | O(1) | ortalama O(1) |
| Elinde önceki node varken araya ekleme | O(1) | O(n) |
| Değere göre arama | O(n) | O(n) |

Kâğıt üzerinde linked list çok işlemde array'den iyi görünür. Pratikte ise array çoğu zaman kazanır: node'lar bellekte dağınık olduğu için her `next` adımı muhtemelen bir cache miss'tir (önbellekte bulunamayan okuma). Linked list'i asıl haklı çıkaran durum, **ortadan çok sık ekleme ve silme** yapılması ve elde node'a doğrudan bir referans bulunmasıdır. [LRU cache](/topics/ds-lru-cache/) bunun en iyi örneğidir.

## Nerede kullanılır

- [Stack](/topics/ds-stack/) ve [queue](/topics/ds-queue/) uygulamaları.
- Hash table'larda aynı kovaya düşen elemanları zincirlemek (chaining).
- İşletim sistemi çekirdeklerinde boş bellek bloklarının ve süreçlerin listeleri.
- [LRU cache](/topics/ds-lru-cache/): hash map ile birlikte [doubly linked list](/topics/ds-doubly-linked-list/).

## Artıları

- Başa ekleme ve baştan silme O(1).
- Elinde node varken araya ekleme ve silme O(1); hiçbir eleman kaymaz.
- Kapasite kavramı yok: her eleman tam ihtiyaç kadar yer kaplar, toptan taşınma olmaz.

## Eksileri

- Index ile erişim yok; i'inci elemana gitmek O(n).
- Her eleman için fazladan bir işaretçi tutulur.
- Node'lar dağınık durduğu için cache dostu değildir; sırayla dolaşmak bile array'den yavaştır.

## Tuzaklar

- Boş listeyi ve tek elemanlı listeyi unutmak. `head.next` yazmadan önce `head`'in null olmadığından emin ol. Sondan silerken tail'i de güncellemeyi unutma.
- Ters çevirirken `next`'i saklamadan oku çevirmek zincirin kalanını kaybettirir.
- Silme işlemlerinde baştaki node'u özel durum olarak ele almak kodu karıştırır. Sahte bir başlangıç node'u (dummy head) eklemek bütün durumları aynı koda indirir.
- "Linked list ekleme O(1)" cümlesi, ekleme yapılacak yerin zaten elinde olduğunu varsayar. Yeri aramak O(n)'dir.

## Kendini sına

### Tek yönlü linked list'te tail tutuyorsun. Sona ekleme O(1). Sondan silme de O(1) olur mu?

Olmaz. Son node'u silmek için tail'i bir önceki node'a taşımak gerekir, ama tek yönlü listede node'lar öncekini bilmez. Sondan bir önceki node'u bulmak için baştan yürümek gerekir: **O(n)**. Her iki uçtan O(1) silme istiyorsan [doubly linked list](/topics/ds-doubly-linked-list/) kullanırsın.

### Bir linked list'in ortasındaki node'u tek geçişte nasıl bulursun?

İki işaretçiyle: biri birer, diğeri ikişer adım ilerler. Hızlı olan sona vardığında yavaş olan tam ortadadır. Bu, [fast & slow pointers](/topics/pattern-fast-slow/) kalıbıdır.

### Elinde yalnızca silinecek node'un kendisi var, head yok. Onu nasıl silersin?

Önceki node'a ulaşamadığın için onu doğrudan koparamazsın. Hile: sonraki node'un değerini bu node'a kopyala ve sonraki node'u atla (`node.val = node.next.val; node.next = node.next.next`). Silinecek node son node ise bu yöntem çalışmaz.
