# Combinatorics

"Kaç farklı şekilde?" sorusunu tek tek saymadan cevaplamak. Çoğu soru iki karara bakar: **sıra önemli mi, tekrar var mı?**

## Senaryo

Mert bir pizzacının sitesine "10 malzemeden 3 seç" sayfası ekliyor. Patron soruyor: "Kaç farklı pizza yapabiliyoruz?"

Mert hesaplıyor: ilk malzeme için 10, ikinci için 9, üçüncü için 8 seçenek. 10 × 9 × 8 = **720**. Menüye yazıyor.

Ama mantar–zeytin–mısır ile mısır–mantar–zeytin **aynı pizza**. Her pizza 6 kez sayılmış. Doğru cevap 720 / 6 = **120**.

## Çarpma kuralı

Bir işi adım adım yapıyorsan ve her adımda kaç seçenek olduğu belliyse seçenekleri **çarp**. Bir işi ya böyle ya şöyle yapıyorsan **topla**.

3 gömlek ve 4 pantolon: 3 × 4 = 12 kıyafet. Otobüsle 3, trenle 2 sefer varsa: 3 + 2 = 5 yol.

## Dört durum

n seçenekten k tane seçiliyor:

| | Tekrar yok | Tekrar var |
|---|---|---|
| **Sıra önemli** | n! / (n − k)! | nᵏ |
| **Sıra önemsiz** | C(n, k) = n! / (k! · (n − k)!) | C(n + k − 1, k) |

n = 10, k = 3 için:

| Örnek | Sonuç |
|---|---|
| yarışta ilk üç sıra | 720 |
| 3 haneli şifre | 1.000 |
| 3 malzemeli pizza | 120 |
| 3 top dondurma, aynısından olabilir | 220 |

C(n, k) "n'nin k'lisi" diye okunur; İngilizcesi "n choose k".

## Factorial olmadan hesaplamak

20! 64 bit'e sığar, 21! sığmaz. Oysa C(34, 17) yalnızca 2,3 milyar. Factorial'lara hiç uğramadan, çarpıp hemen bölerek ilerle:

C(10, 3): 1 × 10 / 1 = 10 → 10 × 9 / 2 = 45 → 45 × 8 / 3 = **120**

Her adımda bölme tam çıkar, çünkü ara sonuçların kendisi de birer C(n, i)'dir: 10 = C(10, 1), 45 = C(10, 2).

## Pascal üçgeni

```
      1
     1 1
    1 2 1
   1 3 3 1
  1 4 6 4 1
```

Her sayı üstündeki ikisinin toplamı: `C(n, k) = C(n−1, k−1) + C(n−1, k)`. Anlamı basit: son malzemeyi ya aldın ya almadın.

Izgarada sağa ve aşağı giden yolların sayısı da budur. m satır, n sütunda toplam m + n − 2 adım var ve hangilerinin aşağı olacağını seçiyorsun: C(m + n − 2, m − 1). Engel varsa [grid DP](/topics/algo-dp-grid/) gerekir.

## Sonuç çok büyükse

Sorular çoğu zaman "cevabı 10⁹ + 7'ye göre mod al" der. Toplama ve çarpmada her adımda mod alınabilir. **Bölmede alınamaz**.

Bölmek yerine tersiyle çarpılır. p asal ve a onun katı değilse a'nın tersi `a^(p−2) mod p`'dir (Fermat); hızlı üs almayla bulunur. Ayrıntısı [number theory](/topics/base-number-theory/) konusunda.

## Saymak yerine üretmek

Bütün sıralamalar isteniyorsa [backtracking](/topics/pattern-backtracking/). Yalnızca **bir sonraki** sıralama isteniyorsa (next permutation) hepsini üretmeye gerek yok. `[1, 3, 5, 4, 2]` için:

1. Sağdan bak, düşüşün bozulduğu ilk yeri bul: 3 (sağında 5 var).
2. Sağındakilerden 3'ten büyük olan en küçüğü bul: 4. Yer değiştir: `[1, 4, 5, 3, 2]`
3. Sağ tarafı ters çevir: `[1, 4, 2, 3, 5]`

Sağ taraf büyükten küçüğe sıralıydı, yani o hâliyle mümkün olan son sıralamaydı. Bu yüzden sol eleman bir büyüğüne geçer, sağ taraf en küçüğünden başlar.

## Nerede kullanılır

- Şifre gücü: kaç deneme gerekir?
- Olasılık: istenen durum / bütün durumlar.
- Test planlamak: kaç farklı ayar birleşimi var?
- Deneme yapmadan önce "bütün ihtimalleri gezmek mümkün mü?" kararı.

## Artıları

- Milyarlarca ihtimali birkaç çarpmayla sayar.
- Kodlamadan önce kaba kuvvetin yetip yetmeyeceğini gösterir.
- Birçok dynamic programming sorusunun tek satırlık cevabıdır.

## Eksileri

- Küçük bir koşul değişikliği formülü tamamen değiştirebilir.
- Sonuçlar çok hızlı büyür ve taşar.
- Engel ya da özel kural varsa formül yetmez, tablo gerekir.

## Tuzaklar

- Sırası önemsiz şeyleri sıralı saymak. Küçük bir örneği elle listele: 3 şeyden 2 seçince 3 mü çıkıyor, 6 mı?
- Factorial'ı taşırmak. 21! 64 bit'e sığmaz.
- Mod aldıktan sonra normal bölme yapmak. Sonuç anlamsız çıkar.
- "En az bir" sorularını doğrudan saymak. Bütün durumlardan "hiç olmayan"ı çıkarmak çoğu zaman tek adımdır.

## Kendini sına

### 4 haneli şifrelerin kaçında en az bir tekrar eden rakam var?

Bütün şifreler 10⁴ = 10.000. Hiç tekrar etmeyenler 10 × 9 × 8 × 7 = 5.040. Fark **4.960**.

### "KASA" kelimesinin harfleri kaç farklı sırada yazılır?

4! = 24, ama iki A yer değiştirince kelime değişmez: 24 / 2! = **12**.

### 5 özdeş çikolatayı 3 çocuğa kaç farklı şekilde dağıtırsın?

Çikolatalar sıraya dizilir, araya 2 çubuk konur. 7 yerden 2'si çubuk: C(7, 2) = **21**. Tablodaki "sıra önemsiz, tekrar var" durumudur: C(3 + 5 − 1, 5).
