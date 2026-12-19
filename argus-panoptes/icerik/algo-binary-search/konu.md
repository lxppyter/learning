# Binary search

Sıralı bir array'de ortaya bakıp her adımda yarısını eleyerek arama yapmak. 1 milyar elemanda aradığını en fazla 30 adımda bulur: O(log n).

## Senaryo

Nil bir uygulamanın hata kaydını inceliyor. Zamana göre sıralı 8 milyon satır var ve kullanıcı "hata 14:32'den sonra başladı" diyor. Dosyayı baştan tarayan betiği her seferinde dakikalar sürüyor.

Çocukken telefon rehberinde isim ararken ne yaptığını hatırlıyor: ortasını aç, aradığın isim daha mı önde, daha mı arkada, bak; yarısını bırak, kalan yarının ortasını aç. 8 milyon satırda bu yalnızca **23** bakış demek.

Tek şart, kayıtların sıralı olması. Sıralılar.

## Nasıl çalışır?

Cevabın bulunabileceği aralığı iki sınırla tutarız. Her adımda ortadaki elemana bakar, cevabın olamayacağı yarıyı atarız.

`[1, 3, 4, 6, 7, 8, 10, 13, 14]` içinde 7'yi arayalım:

| Adım | lo | hi | mid | a[mid] | Karar |
|---|---|---|---|---|---|
| 1 | 0 | 8 | 4 | 7 | bulundu |

Şanslı bir örnek. 10'u arayalım:

| Adım | lo | hi | mid | a[mid] | Karar |
|---|---|---|---|---|---|
| 1 | 0 | 8 | 4 | 7 | 7 < 10, lo = 5 |
| 2 | 5 | 8 | 6 | 10 | bulundu |

11'i arasaydık üçüncü adımda mid = 7 (13) olur, hi = 6'ya düşer, lo hi'yı geçerdi: **yok**.

## Neden log n?

Her adımda aralık yarıya iner: n → n/2 → n/4 → … → 1. n'i kaç kez ikiye bölebilirsin? log₂ n kez.

| n | En fazla adım |
|---|---|
| 1.000 | 10 |
| 1.000.000 | 20 |
| 1.000.000.000 | 30 |

Veri bin katına çıkınca iş yalnızca 10 adım artar.

## Asıl işe yarayan sürüm: lower bound

Çoğu gerçek soruda "tam olarak x var mı?" değil, "**x'ten küçük olmayan ilk eleman nerede?**" diye sorulur. Nil'in sorusu da budur: 14:32 ve sonrası nerede başlıyor? Buna lower bound (alt sınır) denir.

```
lo = 0, hi = n            ← hi dahil değil
lo < hi olduğu sürece:
    mid = (lo + hi) / 2
    a[mid] < x ise  lo = mid + 1     ← mid kesinlikle cevap değil
    değilse         hi = mid         ← mid cevap olabilir, tut
cevap = lo
```

`[1, 3, 3, 3, 7]` içinde 3 için lower bound **1**'dir (ilk 3). Aynı kodun `a[mid] <= x` hâli upper bound'dur ve 3'ten büyük ilk elemanı, yani **4**'ü verir. İkisinin farkı 3'ün kaç kez geçtiğidir: 4 − 1 = 3.

Eleman yoksa lower bound, onun **eklenmesi gereken yeri** verir.

## Sınırları doğru kurmak

Binary search'ün ünü, kolay görünüp yanlış yazılmasından gelir. İki tutarlı şablon var; birini seç ve karıştırma:

| | Kapalı aralık [lo, hi] | Yarı açık aralık [lo, hi) |
|---|---|---|
| Başlangıç | hi = n − 1 | hi = n |
| Döngü | lo <= hi | lo < hi |
| Sağı atmak | hi = mid − 1 | hi = mid |
| Solu atmak | lo = mid + 1 | lo = mid + 1 |

Her turda aralığın **gerçekten küçüldüğünden** emin ol. Küçülmüyorsa döngü sonsuza gider.

## Hazır sürümler

- Python: `bisect.bisect_left` ve `bisect_right`.
- Go: `slices.BinarySearch`, `sort.Search`.
- Rust: `binary_search` ve `partition_point`.
- TypeScript: standart kütüphanede yok.

## Nerede kullanılır

- Sıralı listelerde arama; veritabanı index'lerinde [B-Tree](/topics/ds-b-tree/) node'unun içi.
- `git bisect`: hatayı getiren commit'i yarılayarak bulmak.
- Aralık sorguları: bir zaman aralığının başını ve sonunu bulmak.
- Cevabın kendisini aramak: [binary search on answer](/topics/pattern-binary-search-answer/).

## Artıları

- Çok büyük veride bile birkaç on adım.
- Ek bellek gerektirmez: O(1).
- Sıralı olan her şeyde çalışır; yalnızca array'lerde değil, "hayır hayır hayır evet evet" biçimindeki her soruda.

## Eksileri

- Veri sıralı olmalı. Tek bir arama için sıralamak (O(n log n)) düz taramadan (O(n)) pahalıdır.
- Index ile O(1) erişim ister; [linked list](/topics/ds-linked-list/)'te işe yaramaz.
- Sınır hatalarına açıktır.

## Tuzaklar

- `mid = (lo + hi) / 2` ifadesinin taşması. 32 bit tam sayılarda çok büyük dizilerde `lo + hi` sınırı aşabilir; güvenlisi `lo + (hi - lo) / 2`.
- `lo = mid` yazmak. Aralıkta iki eleman kaldığında mid = lo olur ve döngü bitmez.
- Sıralı olmayan array'de çalıştırmak. Hata vermez, sessizce yanlış sonuç döndürür.
- Tekrar eden elemanlarda "ilkini" beklemek. Düz binary search herhangi birini bulur; ilki için lower bound kullan.

## Kendini sına

### `[2, 5, 5, 5, 9]` için 5'in ve 6'nın lower bound'u kaçtır?

5'ten küçük olmayan ilk eleman index **1**. 6'dan küçük olmayan ilk eleman 9, index **4**. 6 array'de yok; 4 onun eklenmesi gereken yerdir.

### 1.000 elemanlı bir array'de 3 arama yapacaksın ve array sıralı değil. Sıralamalı mısın?

Hayır. Düz tarama 3 × 1.000 = 3.000 adım. Sıralama tek başına yaklaşık 1.000 × 10 = 10.000 adım. Aynı array'de onlarca arama yapılacaksa sıralamak kazandırmaya başlar.

### Döndürülmüş sıralı array'de, örneğin `[6, 7, 9, 1, 3, 4]`, binary search çalışır mı?

Küçük bir ekle çalışır. Ortadan bölünce iki yarıdan **en az biri** her zaman düzgün sıralıdır. Hangisinin sıralı olduğuna uçlarına bakarak karar ver; aranan değer o yarının sınırları içindeyse oraya, değilse diğerine git. Yine O(log n).
