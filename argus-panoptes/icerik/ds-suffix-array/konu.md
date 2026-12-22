# Suffix array

Bir metnin bütün **sonlarını** (suffix) alfabetik sıraya dizip yalnızca başlangıç yerlerini saklamak. Metin bir kez hazırlanır, sonra içinde her kelime [binary search](/topics/algo-binary-search/) ile bulunur.

## Senaryo

Kerem bir DNA arama aracı yazıyor. Metin **hiç değişmiyor**: 1 milyon harf. Ama her gün binlerce araştırmacı içinde farklı bir dizi arıyor: "`GATTACA` kaç kez geçiyor?"

[KMP](/topics/algo-kmp/) ile her arama 1 milyon harfi baştan sona okuyor. 10.000 arama, 10 milyar adım.

Aranan kelimeler değişiyor ama metin aynı. Hazırlığı kelimeye değil, **metne** yapmak gerekiyor.

## Fikir: her parça, bir suffix'in başıdır

`banana` metninin suffix'leri, başladıkları yerle birlikte:

```
0 banana    1 anana    2 nana    3 ana    4 na    5 a
```

Metnin içinde geçen her kelime, bu suffix'lerden birinin **başında** durur. `nan`, 2'deki `nana`'nın başıdır.

Şimdi suffix'leri alfabetik sırala:

| Sıra | Başlangıç | Suffix | Öncekiyle ortak baş |
|---|---|---|---|
| 0 | 5 | a | 0 |
| 1 | 3 | ana | 1 |
| 2 | 1 | anana | 3 |
| 3 | 0 | banana | 0 |
| 4 | 4 | na | 0 |
| 5 | 2 | nana | 2 |

Suffix array yalnızca ikinci sütundur: `[5, 3, 1, 0, 4, 2]`. Suffix'lerin kendisi saklanmaz; metin zaten elimizde.

## Aramak

`ana` ile başlayan suffix'ler sıralı listede **yan yana** durur: 1 ve 2. Binary search ile grubun başını ve sonunu bul; aradaki fark, kelimenin kaç kez geçtiğidir: 2.

1 milyon harflik metinde grubun bir ucunu bulmak 20 karşılaştırma sürer. m harfli kelime için arama O(m log n).

## LCP: öncekiyle ortak baş

Son sütuna LCP (longest common prefix) denir. Birbirine en çok benzeyen suffix'ler sıralamada komşudur. Bu yüzden:

- **En uzun tekrar eden parça**, en büyük LCP'dir: 3, yani `ana`.
- **Farklı parça sayısı**, bütün parçalardan LCP toplamını çıkararak bulunur: 6·7/2 − 6 = 15.

Kasai algoritması bu sütunu O(n)'de hesaplar. Suffix'leri metindeki sırayla gezer: bir suffix öncekiyle h harf ortaksa, ilk harfi atılmış hâli en az h − 1 harf ortaktır. Sayım hiç sıfırdan başlamaz.

## Kurmak

Bütün suffix'leri doğrudan sıralamak uzun tekrarlarda yavaştır: iki suffix'i karşılaştırmak O(n) sürebilir.

**Prefix doubling** şöyle yapar:

1. Suffix'leri ilk harflerine göre numarala.
2. İlk 2 harfe göre sırala. Bunun için iki numara yeter: kendi numaran ve 1 sonrakinin numarası.
3. İlk 4 harf için yine iki numara yeter: kendi numaran ve 2 sonrakinin numarası.
4. Bütün numaralar farklı olana kadar ikiye katla.

log n tur, her turda bir sıralama: O(n log² n).

## Nerede kullanılır

- DNA dizilerinde arama araçları (çoğu, bunun sıkıştırılmış bir hâlini kullanır).
- bzip2 sıkıştırmasının temelindeki Burrows-Wheeler dönüşümü.
- Uzun metinlerde tekrar eden ve ortak parçaları bulmak.

## Artıları

- Metin bir kez hazırlanır, arama metnin uzunluğundan neredeyse bağımsızdır.
- Yalnızca bir sayı listesi: aynı işi yapan suffix tree'den çok daha az bellek kullanır.
- Arama, sayma, en uzun tekrar: hepsi aynı yapıdan çıkar.

## Eksileri

- Metin değişirse yeniden kurmak gerekir.
- Kurması uzun sürer; tek bir arama için değmez.
- Metnin kendisi de bellekte durmalıdır.

## Tuzaklar

- Kısa suffix'i unutmak. `a`, `ana`'dan önce gelir; metnin dışına taşan numarayı hepsinden küçük say (−1).
- Suffix'leri gerçek metin parçaları olarak saklamak. 1 milyon harfte toplam 500 milyar harf eder.
- Yeni numaraları eski diziye yazmak. Bir tur boyunca eski numaralar gerekir, ayrı dizi kullan.
- İki metnin ortak parçasını ararken araya ayırıcı koymamak. Parça iki metne birden taşar; metinlerde geçmeyen bir karakterle birleştir.

## Kendini sına

### `banana` içinde `nan` kaç kez geçiyor? Tabloda nereye bakarsın?

`nan` ile başlayan suffix'ler: yalnızca 5. sıradaki `nana`. Cevap 1.

### İki metnin en uzun ortak parçasını suffix array ile nasıl bulursun?

İkisini `a#b` gibi bir ayırıcıyla birleştirip suffix array kur. Komşu iki suffix **farklı** metinlerden geliyorsa LCP'leri adaydır; en büyüğü cevaptır.

### Metin bir kez aranacaksa suffix array kurar mısın?

Hayır. Kurmak, metni bir kez baştan sona okumaktan pahalıdır. KMP ya da dilin hazır araması yeter.
