# KMP

Bir metnin içinde bir kelimeyi, metinde **hiç geri dönmeden** aramak. Kelimenin kendi içindeki tekrarları önceden hesaplar ve uyuşmazlıkta baştan başlamak yerine kaldığı yerden devam eder. n metnin, m kelimenin uzunluğu olmak üzere O(n + m). Adı Knuth, Morris ve Pratt'tan gelir.

## Senaryo

Volkan bir güvenlik cihazında ağdan akan veride belirli bir imzayı arıyor. Veri sürekli geliyor ve **saklanmıyor**: bir byte geçtikten sonra ona geri dönmek mümkün değil.

Bilinen yöntem şu: kelimeyi metnin her konumuna koy, harf harf karşılaştır, uyuşmazsa bir sağa kay ve **baştan** başla. Volkan'ın akışında bu çalışmıyor; kaydırıp baştan başlamak, geçmiş harfleri tekrar okumak demek.

Üstelik gereksiz. `ABAB` uyuştuysa metnin son dört harfinin ne olduğunu zaten biliyoruz.

## Gereksiz iş nerede?

Kelime `ABABC`, metin `ABABABC`:

```
metin : A B A B A B C
kelime: A B A B C
                ^ uyuşmadı: A beklenen C değil
```

Uyuşan kısım `ABAB`. Onun **sonundaki** `AB`, kelimenin **başındaki** `AB` ile aynı. Öyleyse kelimeyi iki sağa kaydırabilir ve ilk iki harfi hiç kontrol etmeden devam edebiliriz:

```
metin : A B A B A B C
kelime:     A B A B C
                ^ buradan devam
```

Metindeki konumumuz hiç geri gitmedi.

## LPS tablosu

Her konum için şu sorunun cevabını önceden hesaplarız: "buraya kadarki parçanın, hem başı hem sonu olan en uzun kısmı kaç harf?" (parçanın kendisi sayılmaz). Buna LPS (longest proper prefix which is also suffix) denir.

| Konum | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Harf | A | B | A | B | C |
| Parça | A | AB | ABA | ABAB | ABABC |
| LPS | 0 | 0 | 1 | 2 | 0 |

Uyuşmazlık olduğunda, o ana kadar uyuşan k harf varsa k yerine **lps[k − 1]** harf uyuşmuş gibi devam ederiz. Örnekte k = 4, lps[3] = 2: iki harf cepte.

## Tabloyu kurmak da aynı algorithm

LPS'i hesaplamak, kelimeyi **kendi içinde** aramaktır. O ana kadar uyuşan uzunluk `k` olsun. Yeni harf kelimenin k'ıncı harfiyle aynıysa k artar; değilse `k = lps[k − 1]` ile geri çekilip tekrar denenir.

## Neden O(n + m)?

İçeride bir `while` olduğu için ilk bakışta O(n · m) gibi görünür. Ama k her harfte **en fazla bir** artar. Her geri çekilme onu en az bir azaltır. Artmadan azalamayacağı için bütün aramadaki geri çekilmelerin toplamı en fazla n'dir.

| | En kötü durum | Örnek: metin `AAAA…AB` |
|---|---|---|
| Düz arama | O(n · m) | her konumda m karşılaştırma |
| KMP | O(n + m) | tek geçiş |

## Tek kelime mi, çok kelime mi?

Aynı anda binlerce kelime aranıyorsa KMP'yi her biri için çalıştırmak yerine kelimeler bir [trie](/topics/ds-trie/)'ye konur ve aynı geri çekilme fikri trie üzerinde uygulanır: Aho-Corasick algoritması. Virüs tarayıcıları ve kelime filtreleri böyle çalışır.

Metin hep aynıysa ve aranan kelimeler değişiyorsa hazırlığı metne yapmak daha iyidir: [suffix array](/topics/ds-suffix-array/). Aynı uzunlukta çok sayıda parça karşılaştırılıyorsa [rolling hash](/topics/algo-rolling-hash/) kullanılır.

## Nerede kullanılır

- Geri dönülemeyen akışlarda desen aramak: ağ trafiği, seri port, canlı kayıt.
- DNA gibi harf çeşidi az, tekrarı çok dizilerde arama.
- Bir metnin tekrar eden bir parçadan oluşup oluşmadığını bulmak.
- Aho-Corasick gibi çoklu arama algoritmalarının temeli.

## Artıları

- En kötü durumda da O(n + m).
- Metinde geri dönmez; akışla çalışır.
- LPS tablosu tek başına birçok soruyu çözer.

## Eksileri

- Günlük metinlerde hazır arama fonksiyonları genellikle daha hızlıdır; işlemcinin toplu karşılaştırma komutlarını kullanırlar.
- O(m) ek bellek.
- Tablonun mantığı ilk seferde zor anlaşılır.

## Tuzaklar

- Uyuşmazlıkta k'yı 0 yapmak. Örtüşen eşleşmeler kaçar; doğrusu `lps[k − 1]`.
- Geri çekilmeyi `if` ile yazmak. Birden çok kez çekilmek gerekebilir; `while` olmalı.
- Tam eşleşmeden sonra k'yı 0 yapmak. `AAAA` içinde `AA` 3 kez geçer; devam etmek için k yine `lps[k − 1]` olmalı.
- Gerçek projede elle KMP yazmak. Önce dilin hazır aramasını kullan; KMP'ye akış ya da özel bir ihtiyaç varsa geç.

## Kendini sına

### `AABAA` için LPS tablosunu çıkar.

A: 0. AA: 1. AAB: 0. AABA: 1 (`A`). AABAA: 2 (`AA`). Sonuç **[0, 1, 0, 1, 2]**.

### Bir kelimenin, küçük bir parçanın tekrarından oluştuğunu LPS ile nasıl anlarsın?

Uzunluk m, son LPS değeri L olsun. L > 0 ve m, (m − L)'ye tam bölünüyorsa kelime (m − L) uzunluğundaki parçanın tekrarıdır. `ABABAB`: m = 6, L = 4, 6 − 4 = 2 ve 6 ikiye bölünür: parça `AB`. `ABABA`: L = 3, 5 − 3 = 2 ve 5 ikiye bölünmez: değildir.

### `AAAAAB` kelimesinde son harfte uyuşmazlık olunca neden birden çok geri çekilme gerekebilir?

5 harf uyuşmuşken metinden `C` gelsin. lps[4] = 4: 4 harf cepte, ama sıradaki harf A, C değil. lps[3] = 3, yine A… Sırayla 4, 3, 2, 1, 0'a çekilir ve ancak orada C'yi geçer. Bu 5 geri çekilmenin bedeli daha önceki 5 artışla ödenmişti.
