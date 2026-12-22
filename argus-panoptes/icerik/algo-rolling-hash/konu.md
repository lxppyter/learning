# Rolling hash

Bir metnin belirli uzunluktaki **bütün parçalarını** birer sayıya çevirmek. Parça bir harf kayınca sayı baştan hesaplanmaz, O(1)'de güncellenir. Kelime aramada kullanılan hâline Rabin-Karp denir.

## Senaryo

Selin üniversitede ödevleri karşılaştırıyor. İki metin var, ikisi de yaklaşık 100.000 harf. Soru: "Bu ikisinin ortak olan **en uzun parçası** hangisi?"

İlk denemesi birinci metnin her parçasını ikincide aramak. Yalnızca 50 harfli parçalar için bile 100.000 × 100.000 karşılaştırma demek. Üstelik uzunluk belli değil; 51, 52, 53 de denenmeli.

Harfleri tekrar tekrar karşılaştırmak yerine, her parçayı **tek bir sayı** ile temsil edebilir miyiz?

## Fikir: metni sayı gibi okumak

`31415` metninde 3 uzunluğundaki parçalara bakalım. Rakamlar zaten bir sayı oluşturuyor:

| Parça | Sayı | Öncekinden nasıl bulunur? |
|---|---|---|
| `314` | 314 | |
| `141` | 141 | 314'ün sonuna 1 ekle: 3141. Baştaki 3'ü at: 3141 − 3·1000 |
| `415` | 415 | 141'in sonuna 5 ekle: 1415. Baştaki 1'i at: 1415 − 1·1000 |

Parçanın kaç harf olduğu fark etmiyor: her kayma bir çarpma, bir toplama ve bir çıkarma.

Harflerde de aynısı yapılır. Yalnızca 10 yerine daha büyük bir taban (**base**) kullanılır ve sayı büyüyüp taşmasın diye hep bir asal sayıya göre **mod** alınır:

```
yeni = eski · base + giren harf − çıkan harf · baseᵐ   (mod p)
```

## Aynı sayı, aynı parça mı?

- Sayılar **farklıysa** parçalar kesinlikle farklıdır.
- Sayılar **aynıysa** parçalar büyük ihtimalle aynıdır, ama kesin değildir. Mod yüzünden iki farklı parça aynı sayıya düşebilir. Buna collision denir.

Bu yüzden sayı tutunca harfler bir kez karşılaştırılır. Sayı, denenmesi gereken yerleri eler; son sözü metin söyler.

## En uzun ortak parça

50 harflik ortak bir parça varsa 49 harflik de vardır: o parçanın son harfini at. Cevap "var, var, var, yok, yok" diye diziliyor; uzunluk [binary search](/topics/pattern-binary-search-answer/) ile bulunur.

1. Bir uzunluk seç.
2. Birinci metnin o uzunluktaki bütün parçalarının hash'lerini [hash table](/topics/ds-hashmap/)'a koy.
3. İkinci metnin parçalarını orada ara.
4. Bulunduysa daha uzununu, bulunmadıysa daha kısasını dene.

Her deneme ortalama O(n). 100.000 harf için yaklaşık 17 deneme yeter.

## KMP mi, rolling hash mi?

| | [KMP](/topics/algo-kmp/) | Rolling hash |
|---|---|---|
| Tek kelime aramak | O(n + m), kesin | ortalama O(n + m) |
| Aynı uzunlukta çok kelime | her biri için ayrı arama | tek geçiş |
| En uzun tekrar ya da ortak parça | uygun değil | binary search ile rahat |

## Nerede kullanılır

- rsync gibi araçlarda, bir dosyanın yalnızca değişen kısımlarını göndermek.
- Yedekleme sistemlerinde aynı veri bloğunu bir kez saklamak.
- Kopya ödev ve kopya kod bulan araçlar.

## Artıları

- Parçanın uzunluğu ne olursa olsun kaydırmak O(1).
- Aynı fikir arama, tekrar bulma ve karşılaştırma sorularının hepsinde çalışır.
- Kodu kısadır.

## Eksileri

- Collision ihtimali var; sonuç kontrol edilmezse yanlış olabilir.
- Kötü seçilmiş sabitlerde süre O(n · m)'e düşebilir.
- Yalnızca birebir aynı parçaları bulur, benzerleri bulmaz.

## Tuzaklar

- Çıkarmadan sonra negatife düşmek. Birçok dilde `%` negatif sonuç verebilir; mod almadan önce p ekle.
- Çarpımın taşması. JavaScript'te sayılar 2⁵³'ten sonra hassasiyet kaybeder; p'yi buna göre küçük seç.
- Hash tutunca harflere bakmadan "bulundu" demek.
- Harfleri 0'dan başlatmak. `a = 0` olursa `a`, `aa` ve `aaa` aynı sayıyı verir. Uzunluklar farklı olabiliyorsa 1'den başla.

## Kendini sına

### Herkese açık bir serviste base ve p sabit yazılmış. Ne sorun çıkabilir?

Sabitleri bilen biri, hepsi aynı hash'e düşen parçalar hazırlayıp servisi yavaşlatabilir. Çözüm: base'i program başlarken rastgele seçmek.

### Uzunlukları farklı 1.000 kelimeyi aynı anda aramak istiyorsun. Rolling hash uygun mu?

Her farklı uzunluk için ayrı bir geçiş gerekir. Uzunluk çeşidi azsa olur; çoksa [trie](/topics/ds-trie/) üzerine kurulan Aho-Corasick daha uygundur.

### Neden en uzun ortak parçada binary search yapabiliyoruz?

Uzunluk k için ortak parça varsa k − 1 için de vardır. Cevap tek yönde değiştiği için yarısı her adımda elenir.
