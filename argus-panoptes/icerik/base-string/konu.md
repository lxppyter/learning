# String

Harflerden oluşan bir dizi. Array gibi görünür ama iki farkı vardır: çoğu dilde **değiştirilemez** (immutable) ve "bir harf" her zaman bir byte değildir.

## Senaryo

Selin bir kelime oyunu yazıyor. Oyuncu `KABAK` ile `BAKKA` harflerinin aynı olup olmadığını soruyor, oyun da cevap veriyor.

İlk sürüm bir kelimenin bütün harf sıralarını üretip diğerini arıyor. 5 harfte sorun yok: 120 sıra. 12 harfli bir kelimede **479 milyon** sıra çıkıyor ve oyun donuyor.

Oysa sıraların hiçbiri gerekmiyor. Tek soru şu: her harften **kaçar tane** var?

## Harfleri saymak

| | K | A | B |
|---|---|---|---|
| KABAK | 2 | 2 | 1 |
| BAKKA | 2 | 2 | 1 |

Sayılar aynıysa iki kelime birbirinin anagram'ıdır. Bir kelimeyi sayarken artır, diğerini sayarken azalt; sonunda hepsi 0 olmalı. O(n).

Bu, string sorularında en sık işe yarayan araçtır. Küçük harfli İngilizce metinlerde [hash table](/topics/ds-hashmap/) yerine 26 elemanlı bir array yeter: `index = harf − 'a'`.

## Immutable ne demek?

JavaScript, Python, Go ve Java'da bir string'in harfini değiştiremezsin; her "değişiklik" yeni bir string üretir. Bunun en pahalı hâli döngüde birleştirmektir:

```
sonuç = ""
her harf için:
    sonuç = sonuç + harf   ← o ana kadarki her şey yeniden kopyalanabilir
```

1 + 2 + 3 + … + n = O(n²) kopyalama. Doğrusu parçaları bir listede ya da builder'da toplayıp **en sonda bir kez** birleştirmek: O(n).

Örnek: `aaabcc` → `a3bc2`. Aynı harfin bittiği yerde harfi ve sayısını listeye ekle.

## Palindrome: ortadan dışa

Tersten de aynı okunan en uzun parçayı bulalım. `kabakta` içinde cevap `kabak`.

Bütün parçaları tek tek denemek O(n³). Daha iyisi, palindrome'un **ortasını** seçip iki yana açılmak:

```
k a b a k t a
    ^            orta: b
  a   a          aynı, aç
k       k        aynı, aç
                 sınıra geldik: kabak
```

Orta bir harf olabilir (`kabak`) ya da iki harfin arası (`abba`). n harf için 2n − 1 orta var, her biri en fazla n adım: **O(n²)**, ek bellek O(1).

## Bir harf kaç byte?

`ağaç` 4 harftir ama UTF-8'de **6 byte** tutar, çünkü ğ ve ç ikişer byte'tır.

| Dil | `"ağaç"` uzunluğu | Neyi sayar? |
|---|---|---|
| Go, Rust, C++ | 6 | byte |
| JavaScript, Java | 4 | UTF-16 birimi (bir emoji 2 sayılır) |
| Python | 4 | harf (code point) |

Mülakat soruları genellikle yalnızca İngilizce harf kullanır ve bu fark ortaya çıkmaz. Gerçek projede ortaya çıkar.

Türkçe'de bir tuzak daha var: `I` harfinin küçüğü `ı`, `İ` harfinin küçüğü `i`'dir. Dil belirtilmeden küçültülen metinler bu yüzden eşleşmeyebilir.

## Hangi soruda hangi araç?

| Soruda geçen | Dene |
|---|---|
| anagram, aynı harfler | harf saymak |
| tekrarsız en uzun parça | [sliding window](/topics/pattern-sliding-window/) |
| palindrome mu? | [two pointers](/topics/pattern-two-pointers/) |
| iç içe parantez, ifade | [stack](/topics/ds-stack/) |
| bir metinde kelime aramak | [KMP](/topics/algo-kmp/) |
| ortak başlangıç, öneri listesi | [trie](/topics/ds-trie/) |
| iki metnin farkı | [longest common subsequence](/topics/algo-dp-lcs/) |

## Nerede kullanılır

- Form doğrulama, arama, sıkıştırma.
- Derleyiciler ve JSON okuyucular.
- Log ve metin analizi.

## Artıları

- Immutable olduğu için güvenle paylaşılır, hash table'da key olur.
- Her dilde zengin hazır fonksiyonları vardır.

## Eksileri

- Küçük bir değişiklik bile kopya demektir.
- Uzunluk ve index'in anlamı dilden dile değişir.

## Tuzaklar

- Döngüde `+=` ile büyük bir metin kurmak. Builder ya da liste kullan.
- Parça almanın (substring) bedava olduğunu sanmak. Java, Python ve JavaScript'te kopyalama olabilir; döngüde O(n²) eder.
- Yalnızca tek harfli ortaları denemek. `abba` gibi çift uzunluklu palindrome'lar kaçar.
- Türkçe metni dil belirtmeden büyütüp küçültmek. `I` ve `İ` yanlış harfe dönüşür.

## Kendini sına

### Bir kelime listesini, anagram olanlar yan yana gelecek şekilde nasıl gruplarsın?

Her kelime için anagram'larda aynı çıkan bir key üret: harflerini sırala (`KABAK` → `AABKK`). Aynı key'e sahip kelimeler hash table'da aynı gruba düşer.

### Bir kelimenin harflerinden palindrome kurulabilir mi, nasıl anlarsın?

Tek sayıda geçen harfleri say. Palindrome'da her harfin bir eşi vardır, yalnızca ortadaki tek kalabilir. Tek sayıda geçen harf **en fazla bir** ise kurulur.

### 100.000 satırı tek bir metinde birleştireceksin. Hangi yolu seçersin?

Satırları bir listede toplayıp en sonda bir kez birleştirmek. Her satır bir kez kopyalanır. Döngüde `+` kullansaydın ilk satır 100.000 kez kopyalanabilirdi.
