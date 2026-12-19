# Hash table

Anahtarı bir hash fonksiyonundan geçirip çıkan sayıyı array index'i olarak kullanan yapı. Ekleme, arama ve silme ortalamada O(1)'dir; bütün anahtarlar aynı yere düşerse O(n)'e iner.

## Senaryo

Ahmet bir kütüphane uygulaması yazıyor. Her kitabın ISBN'i ile kitap bilgisine ulaşmak istiyor. 2 milyon kitap var.

İlk denemede kitapları bir [array](/topics/ds-array/)'de tutup baştan sona tarıyor: her arama ortalamada 1 milyon karşılaştırma. Sıralayıp [binary search](/topics/algo-binary-search/) yapınca 21 karşılaştırmaya iniyor, ama her yeni kitapta sırayı korumak için elemanları kaydırmak gerekiyor.

Ahmet'in istediği şey, ISBN'i verince kitabın **nerede durduğunu doğrudan hesaplamak**. Hash table tam olarak bunu yapar: anahtardan bir index üretir ve oraya bakar.

## Fikir: anahtardan index'e

Elimizde `m` yuvalı bir array olsun. Bir anahtarı saklamak için:

1. Anahtarı hash fonksiyonuna ver, büyük bir tam sayı al: `h = hash("978-605")`.
2. Bu sayıyı yuva sayısına göre küçült: `index = h % m`.
3. Değeri o yuvaya koy.

Arama da aynı hesabı yapar ve doğrudan o yuvaya bakar. Array'in O(1) index erişimi sayesinde anahtar ne olursa olsun iş sabittir.

İyi bir hash fonksiyonu iki şey yapar: **aynı anahtara her zaman aynı sayıyı verir** ve farklı anahtarları yuvalara **eşit dağıtır**.

## Çakışma (collision)

Yuva sayısı sonlu, anahtarlar sonsuz. İki farklı anahtar aynı yuvaya düşebilir. Buna collision (çakışma) denir ve kaçınılmazdır. İki yaygın çözüm vardır:

- **Separate chaining (zincirleme):** her yuva küçük bir liste tutar. Aynı yuvaya düşenler o listeye eklenir. Bu derste yazdığımız yöntem budur.
- **Open addressing (açık adresleme):** yuva doluysa kurala göre başka bir boş yuva aranır; en basiti bir sonrakine bakmaktır (linear probing). Python'un `dict`'i ve Rust'ın `HashMap`'i bu ailedendir.

## Adım adım: 4 yuvalı bir tablo

Örnekte hash'i basitçe kelimenin harf sayısı kabul edelim (gerçek hash fonksiyonları çok daha iyi dağıtır):

| Ekleme | hash | index = hash % 4 | Yuvalar |
|---|---|---|---|
| "elma" → 3 | 4 | 0 | 0: [elma] |
| "armut" → 5 | 5 | 1 | 1: [armut] |
| "kiraz" → 8 | 5 | 1 | 1: [armut, kiraz] ← çakışma |
| "üzüm" → 2 | 4 | 0 | 0: [elma, üzüm] ← çakışma |

"kiraz"ı ararken index 1'e gideriz ve o yuvadaki kısa listeyi tararız. Liste kısa kaldığı sürece arama hızlıdır.

## Load factor ve büyüme

Eleman sayısının yuva sayısına oranına **load factor** (doluluk oranı) denir: `n / m`. Oran büyüdükçe listeler uzar ve arama yavaşlar. Bu yüzden oran bir eşiği (genellikle 0,75) geçince tablo **iki katına** büyütülür ve bütün anahtarlar yeni yuva sayısına göre yeniden yerleştirilir (rehash).

Rehash O(n)'dir, ama [dinamik array](/topics/ds-array/)'deki gibi seyrek olur. Ortalama maliyet sabit kalır.

## Ortalama O(1), en kötü O(n)

| İşlem | Ortalama | En kötü |
|---|---|---|
| Ekleme | O(1) | O(n) |
| Arama | O(1) | O(n) |
| Silme | O(1) | O(n) |

En kötü durum, bütün anahtarların aynı yuvaya düşmesidir: tablo tek bir uzun listeye döner. Kötü niyetli biri hash fonksiyonunu biliyorsa bunu bilerek tetikleyebilir (hash flooding saldırısı). Bu yüzden modern diller hash fonksiyonunu her çalıştırmada rastgele bir tohumla (seed) başlatır.

## Nerede kullanılır

- Dillerin sözlükleri: `Map`, `dict`, `map`, `HashMap`.
- Tekrarları bulmak, saymak, gruplamak: "Two Sum", "Group Anagrams" gibi soruların çoğu.
- Cache'ler: anahtardan sonuca hızlı erişim; [LRU cache](/topics/ds-lru-cache/).
- Veritabanlarında hash index ve hash join.

## Artıları

- Anahtarla ekleme, arama ve silme ortalamada O(1).
- Anahtar türü esnek: metin, sayı, birleşik anahtar.
- Sayma ve tekrar bulma sorularını O(n²)'den O(n)'e indirir.

## Eksileri

- Sıra yok: "en küçük anahtar", "3 ile 10 arasındaki anahtarlar" gibi soruları verimli cevaplayamaz. Bunlar için [binary search tree](/topics/ds-tree/) ya da sıralı array gerekir.
- En kötü durumda O(n).
- Boş yuvalar ve zincirler yüzünden bellek kullanımı array'den fazladır.

## Tuzaklar

- Değiştirilebilir bir nesneyi anahtar yapmak. Anahtar tabloya girdikten sonra değişirse hash'i de değişir ve onu bir daha bulamazsın. Python bu yüzden `list`'i anahtar olarak kabul etmez.
- Kendi sınıfında eşitliği tanımlayıp hash'i tanımlamamak (ya da tersini). İki eşit nesnenin hash'i de **aynı** olmalıdır.
- Tablo üzerinde dolaşırken sıranın ekleme sırası olduğunu varsaymak. Go'nun `map`'i sırayı bilerek her seferinde karıştırır.
- "Hash table hep O(1)" demek. Bu ortalamadır; mülakatta en kötü durumu ve sebebini de söyle.

## Kendini sına

### Load factor 0,75'i geçince tablo neden iki katına büyür, sabit 10 yuva eklenmez?

Sabit miktarda büyüseydik rehash çok sık olurdu ve her rehash bütün elemanları taşırdı; toplam iş O(n²)'ye çıkardı. İki katına büyüyünce rehash'ler seyrekleşir, toplam kopyalama 2n'yi geçmez ve ekleme başına ortalama maliyet O(1) kalır. Bu, [dinamik array](/topics/ds-array/)'deki hesabın aynısıdır.

### Bir dizide toplamı hedefe eşit iki sayıyı O(n)'de nasıl bulursun?

Diziyi bir kez gez. Her `x` için `hedef - x` daha önce görüldü mü diye hash table'a bak; görüldüyse çift bulundu. Görülmediyse `x`'i tabloya ekle. Her adım ortalamada O(1) olduğu için toplam O(n)'dir. İç içe iki döngü O(n²) olurdu.

### Neden "aralık sorgusu" (10 ile 20 arasındaki anahtarlar) için hash table iyi değildir?

Hash fonksiyonu yakın anahtarları bilerek **dağıtır**; 10 ile 11 bambaşka yuvalara düşer. Aralığı bulmak için bütün tabloyu taramak gerekir: O(n). Sıralı bir yapı (BST, B-Tree, sıralı array) aralığın başını O(log n)'de bulur ve oradan sırayla ilerler.
