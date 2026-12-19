# Trie

Kelimeleri harf harf bir ağaca dizen yapı. Ortak öneki olan kelimeler aynı yolu paylaşır; bir kelimeyi ya da bir öneki aramak, sözlükte kaç kelime olduğundan bağımsız olarak kelimenin uzunluğu kadar sürer.

## Senaryo

Oğuz bir arama kutusuna otomatik tamamlama ekliyor. Kullanıcı "ist" yazdığında "istanbul", "istasyon", "istek" gibi önerilerin anında çıkması gerekiyor. Sözlükte 300.000 kelime var ve kullanıcı her tuşa bastığında sorgu yeniden çalışıyor.

Her tuşta 300.000 kelimeyi tarayıp "bu kelime 'ist' ile başlıyor mu?" diye bakmak çok yavaş. [Hash table](/topics/ds-hashmap/) tam kelimeleri hızlı bulur, ama "şununla başlayanlar" sorusunu bilmez: "ist" ile "istanbul" bambaşka yuvalara düşer.

Oğuz kelimeleri ortak harflerine göre birleştirmeye karar veriyor: "istanbul", "istasyon" ve "istek" aynı "i → s → t" yolundan başlasın. Kullanıcı "ist" yazınca o yolun sonuna git ve altında ne varsa öner.

## Yapı

Her node bir harfin geçişini temsil eder ve çocuklarını harfe göre tutar. Bir kelimenin bittiği node işaretlenir.

```
(kök)
  └─ i
     └─ s
        └─ t
           ├─ a
           │  ├─ n ─ b ─ u ─ l ●
           │  └─ s ─ y ─ o ─ n ●
           └─ e ─ k ●
```

● işareti "burada bir kelime bitiyor" demektir. Bu işaret şarttır: "is" eklenmemişse, i → s yolu var olsa bile "is" sözlükte değildir.

## İşlemler

**Ekleme:** kökten başla, kelimenin her harfi için o harfin çocuğuna in; çocuk yoksa oluştur. Son harfte node'u işaretle.

**Arama:** aynı yolu izle. Yol bir yerde kopuyorsa kelime yok. Yol tamamlanırsa son node'un işaretine bak.

**Önek kontrolü:** arama ile aynı, ama işarete bakmaz. Yol varsa o önekle başlayan en az bir kelime vardır.

**Önekle başlayanları listeleme:** önekin node'una in, oradan aşağıdaki her işaretli node'u topla ([DFS](/topics/algo-graph-traversal/)).

## Adım adım: "ist" önerileri

| Adım | Konum | Ne oldu |
|---|---|---|
| "i" | kök → i | çocuk var, in |
| "s" | i → s | çocuk var, in |
| "t" | s → t | çocuk var, in; önek bulundu |
| Topla | t'nin altı | istanbul, istasyon, istek |

Sözlükte 300.000 kelime olsa da önek bulma adımı **3 harf** sürdü. Toplama adımı yalnızca o önekin altındaki kelimeler kadar iş yapar.

## Maliyet

L kelime uzunluğu olsun:

| İşlem | Maliyet |
|---|---|
| Ekleme | O(L) |
| Tam kelime arama | O(L) |
| Önek kontrolü | O(L) |
| Önekle başlayan k kelimeyi listeleme | O(L + bu kelimelerin toplam uzunluğu) |

Bellek, sözlükteki bütün kelimelerin toplam uzunluğuyla sınırlıdır, ama ortak önekler paylaşıldığı için pratikte daha azdır. Öte yandan her node'un çocuklarını tutan bir map ya da array vardır; az paylaşım olan sözlüklerde trie, kelimeleri düz saklamaktan çok daha fazla yer kaplayabilir.

## Çocukları nasıl tutmalı?

- **Sabit array** (örneğin İngilizce için 26 yuva): çok hızlı, ama her node 26 yuva taşır, çoğu boş.
- **Map** (harf → node): yalnızca var olan çocuklar kadar yer; Türkçe gibi geniş alfabeler ve Unicode için doğal seçim. Bu derste map kullanıyoruz.

## Nerede kullanılır

- Otomatik tamamlama, yazım denetimi önerileri.
- Ağ yönlendiricilerinde en uzun önek eşleşmesi (IP adresleri bit bit bir trie'de tutulur).
- Kelime oyunları: bir harf ızgarasında sözlükteki kelimeleri bulmak (Word Search II).
- Sözlük sıkıştırma ve metin arama yapılarının temeli.

## Artıları

- Arama ve önek sorgusu sözlük boyutundan bağımsız, O(L).
- Önekle başlayanları listelemek doğal ve hızlı.
- Kelimeler alfabetik sırayla gezilebilir.

## Eksileri

- Node başına çocuk tablosu: bellek yükü yüksek olabilir.
- Tam kelime araması için hash table genellikle daha basit ve hızlıdır.
- Node'lar dağınık olduğu için cache dostu değil.

## Tuzaklar

- Kelime sonu işaretini unutmak. O zaman "ist" eklenmemiş olsa bile, "istanbul" yüzünden "ist" var sanılır.
- Silerken işaretli bir node'u fiziksel olarak silmek. Başka bir kelimenin yolunun ortasında olabilir ("is" silinirken "istanbul" kaybolmamalı). Yalnızca işareti kaldır; çocuğu kalmayan node'ları geriye doğru temizle.
- Türkçe metinde harf karşılaştırmasını ASCII sanmak: "İ" ve "ı" ayrı harflerdir; küçük harfe çevirirken dile uygun çevrim kullan.
- Go'da metni bayt bayt gezmek. "ş" iki bayttır; `for _, r := range s` ile rune'lar üzerinde dolaş.

## Kendini sına

### "kar", "kara", "karpuz" kelimeleri eklenmiş bir trie'de kaç node vardır (kök hariç)? "ka" araması ne döner?

Ortak yol k → a → r: 3 node. "kara" için r'den sonra a: 1 node. "karpuz" için r'den sonra p → u → z: 3 node. Toplam **7 node**. "ka" tam kelime olarak aranırsa **yok** döner (a node'u işaretli değil); önek olarak aranırsa **var** döner.

### Neden "önekle başlayan kelime var mı?" sorusu için hash table uygun değildir?

Hash table yalnızca tam anahtarı bilir. Bir önek için cevap vermek ya bütün anahtarları taramayı ya da her kelimenin bütün öneklerini ayrıca tabloya eklemeyi gerektirir. İlki O(n), ikincisi bellekte büyük israf. Trie'de önekler zaten yapının kendisidir.

### 26 yuvalı array ile map arasında hangisini ne zaman seçersin?

Alfabe küçük ve sabitse (yalnızca küçük İngilizce harfler) ve hız kritikse array: çocuğa erişim tek index işlemidir. Alfabe büyükse (Türkçe, Unicode) ya da kelimeler az önek paylaşıyorsa map: boş yuva taşımaz.
