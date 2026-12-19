# Ordered set

Elemanları eklerken ve silerken hep **sıralı** kalan bir küme. Hash table'ın cevaplayamadığı "bundan bir sonraki hangisi?" sorusunu O(log n)'de cevaplar.

## Senaryo

Kerem bir toplantı odası takvimi yazıyor. Yeni bir rezervasyon geldiğinde başka bir rezervasyonla çakışıp çakışmadığını söylemeli.

İlk kodu her istekte bütün rezervasyonlara bakıyor. Yılda 50.000 rezervasyonu olan bir şirkette her tıklama 50.000 karşılaştırma demek.

Kerem bunları bir hash table'a koymayı düşünüyor ama işe yaramıyor: 14:00'te başlayan var mı diye sorabilir, "14:00'ten **sonraki ilk** rezervasyon hangisi?" diye soramaz.

## İki komşuya bakmak yeter

Mevcut rezervasyonlar birbiriyle çakışmıyor. Yeni gelen 14–16 için yalnızca iki rezervasyon sorun çıkarabilir:

- **önceki:** 14'te ya da daha önce başlayanların sonuncusu. 14'ten sonra bitiyorsa çakışır.
- **sonraki:** 14'ten sonra başlayanların ilki. 16'dan önce başlıyorsa çakışır.

Takvim: 9–11, 13–14, 17–18

| İstek | Önceki | Sonraki | Karar |
|---|---|---|---|
| 14–16 | 13–14, 14'te bitiyor | 17–18 | uygun |
| 10–12 | 9–11, 11'de bitiyor | 13–14 | **çakışma** |
| 15–18 | 13–14 | 17–18, 17'de başlıyor | **çakışma** |

50.000 rezervasyonda iki komşuyu bulmak yaklaşık 16 adım.

## Dört temel soru

| Soru | Yaygın adı |
|---|---|
| x'e eşit ya da ondan küçük en büyük | floor |
| x'e eşit ya da ondan büyük en küçük | ceiling |
| x'ten büyük ilk eleman | higher, upper bound |
| a ile b arasındakiler, sırayla | range |

En küçüğü ve en büyüğü almak da kolaydır. [Heap](/topics/ds-heap/) yalnızca birini verir; ortadan bir eleman silmek ordered set'te O(log n)'dir.

## İçinde ne var?

Dengeli bir arama tree'si: [AVL](/topics/ds-avl-tree/) ya da red-black tree. Redis, sorted set için [skip list](/topics/ds-skip-list/) kullanır; veritabanı index'leri [B-tree](/topics/ds-b-tree/)'dir. Fikir aynı: ekle, sil, ara ve sırayla gez, hepsi O(log n).

## Dilinde hazır mı?

| Dil | Hazır yapı |
|---|---|
| Java | `TreeMap`, `TreeSet` |
| C++ | `std::map`, `std::set` |
| Rust | `BTreeMap`, `BTreeSet` |
| Python | yok; `bisect` ile sıralı liste ya da `sortedcontainers` paketi |
| Go, TypeScript | yok; sıralı array ve binary search |

Sıralı array'de arama O(log n), ama araya eklemek O(n)'dir: sağdakiler birer kayar. Kaydırma tek bir blok kopyalama olduğu için birkaç on bin elemana kadar pratikte yeterince hızlıdır. Bu sayfadaki TypeScript, Python ve Go kodları bu yolu kullanır.

## Nerede kullanılır

- Takvim ve rezervasyon çakışmaları.
- Borsada emir defteri: en iyi fiyat ve ondan sonrakiler.
- Liderlik tabloları.
- "Şu saatteki değer neydi?" sorusu: o saate kadarki son kayıt, yani floor.

## Artıları

- Hep sıralı; komşu, aralık, en küçük ve en büyük soruları hızlıdır.
- Ekleme, silme ve arama O(log n).
- Hash table gibi kötü bir hash fonksiyonuna bağlı değildir.

## Eksileri

- Yalnızca "var mı?" soruluyorsa [hash table](/topics/ds-hashmap/) daha hızlıdır: O(1).
- Hash table'dan daha fazla bellek ve daha fazla cache miss.
- "k'ıncı eleman hangisi?" sorusunu hazır yapılar çoğu dilde O(log n)'de cevaplamaz.

## Tuzaklar

- Floor ile lower'ı karıştırmak. Biri eşit olanı kabul eder, diğeri etmez.
- Bulunan komşunun olmayabileceğini unutmak. En küçükten küçüğü yoktur.
- Aynı değerden birden çok varsa set kullanmak. Biri kaybolur; `multiset` ya da sayaçlı bir map gerekir.
- Elemanı koyduktan sonra sıralamaya giren alanını değiştirmek. Yapı bozulur; önce çıkar, değiştir, yeniden ekle.

## Kendini sına

### Bütün rezervasyonlar baştan bilinseydi ordered set gerekir miydi?

Hayır. Bir kez sıralayıp komşuları karşılaştırmak yeterdi ([merge intervals](/topics/pattern-merge-intervals/)). Ordered set, istekler **geldikçe** cevap vermek gerektiğinde işe yarar.

### Sıcaklık kayıtları saat → değer olarak tutuluyor. Saat 14:37'deki değer için hangi soru sorulur?

Floor: 14:37'ye eşit ya da ondan önceki son kayıt. 14:30'da 21 derece kaydedildiyse cevap 21.

### Sıralı array'e 1 milyon elemanı tek tek rastgele sırayla eklemek neden kötü fikir?

Her ekleme ortalama yarım milyon elemanı kaydırır, toplam yaklaşık 250 milyar kaydırma. Hepsi elindeyse önce ekle, sonra **bir kez** sırala; tek tek geliyorsa dengeli tree kullan.
