# Longest common subsequence

İki dizide de **aynı sırayla** geçen en uzun ortak kısmı bulmak. Elemanların yan yana olması gerekmez, sırasının bozulmaması yeter. `git diff`'in ve yazım düzeltmenin altındaki fikir budur; O(n · m).

## Senaryo

Sude bir ekip için ortak düzenlenen belgelerin geçmişini tutuyor. İki sürüm arasında hangi satırların eklendiğini ve silindiğini göstermesi gerekiyor.

İlk denemesi satırları aynı numarayla karşılaştırmak: 1. satır 1. satırla, 2. satır 2. satırla. Belgenin başına tek bir satır eklenince her şey bir kayıyor ve ekran bütün belgenin değiştiğini söylüyor.

Sude'nin asıl sorması gereken şu: iki sürümde de **aynı sırada duran** en fazla kaç satır var? Onlar değişmedi. Kalanlar ya silindi ya eklendi.

## Subsequence, substring değildir

| | Yan yana mı? | KALEM için örnek |
|---|---|---|
| Substring | evet | ALE |
| Subsequence | hayır, sıra yeter | KEM |

KALEM ile KEMAL'in en uzun ortak **substring**'i 2 harflidir: AL ya da EM. En uzun ortak **subsequence**'i ise 3 harflidir: KEM. (KAL da 3 harflidir; cevap tek olmak zorunda değil.)

## Son harflere bak

İki dizinin baştan birer parçasını alalım ve yalnızca son elemanlarını karşılaştıralım:

- **Aynıysa** eşleştiririz: 1 + iki parçanın da son elemansız hâli.
- **Farklıysa** en az biri işe yaramaz. Ya birincinin sonunu atarız ya ikincinin; büyük olan kazanır.

Bunu dört soruyla yazınca:

- **Durum:** f(i, j) = A'nın ilk i, B'nin ilk j elemanının en uzun ortak kısmı.
- **Geçiş:** aynıysa f(i−1, j−1) + 1, değilse max(f(i−1, j), f(i, j−1)).
- **Başlangıç:** biri boşsa 0.
- **Cevap:** f(n, m).

| | K | E | M | A | L |
|---|---|---|---|---|---|
| **K** | 1 | 1 | 1 | 1 | 1 |
| **A** | 1 | 1 | 1 | 2 | 2 |
| **L** | 1 | 1 | 1 | 2 | 3 |
| **E** | 1 | 2 | 2 | 2 | 3 |
| **M** | 1 | 2 | 3 | 3 | **3** |

## Tablodan diff çıkarmak

Sağ alttan geriye yürü. Her adımın bir anlamı var:

- Elemanlar aynı: **değişmedi**, çapraz git.
- Soldaki hücre üsttekinden küçük değil: B'nin bu elemanı **eklendi**, sola git.
- Aksi hâlde: A'nın bu elemanı **silindi**, yukarı git.

Bulunanları ters çevirince KALEM → KEMAL:

```
  K
- A
- L
  E
  M
+ A
+ L
```

Harflerin yerine satırları koy: elindeki artık küçük bir `diff`.

## Yakın akrabası: edit distance

"Bir kelimeyi diğerine çevirmek için en az kaç değişiklik gerekir?" sorusunda silme ve eklemenin yanına **değiştirme** de girer:

- Son harfler aynıysa: f(i−1, j−1), bedava.
- Değilse: 1 + min(sil, ekle, değiştir) = 1 + min(f(i−1, j), f(i, j−1), f(i−1, j−1)).
- Başlangıç artık 0 değildir: f(i, 0) = i, çünkü i harfi silmek i işlemdir.

`kitten` → `sitting` için cevap 3'tür: k → s, e → i, sona g. Telefon klavyesi "bunu mu demek istedin?" derken benzer bir uzaklığa bakar.

## Nerede kullanılır

- `git diff` ve dosya karşılaştırma araçları.
- DNA ve protein dizilerini hizalamak.
- Yazım düzeltme ve bulanık arama (edit distance).
- İntihal tespiti, iki sürümü birleştirme.

## Artıları

- Kaymaları ve araya girenleri doğru görür.
- Aynı tablo hem uzunluğu hem farkın kendisini verir.
- Harf, satır, sayı: eşitliği tanımlı her şeyle çalışır.

## Eksileri

- O(n · m): 100.000 satırlık iki dosya 10 milyar hücre demektir.
- Farkı çıkarmak için bütün tablo bellekte durmalı.

## Tuzaklar

- Substring ile karıştırmak. Ortak substring'de uyuşmayan hücre 0'a döner ve cevap tablonun en büyük değeridir.
- Tabloyu n × m açmak. Boş parçalar için (n + 1) × (m + 1) gerekir.
- Harf ile tablo index'ini karıştırmak. f(i, j), A'nın `i − 1` index'indeki elemanına bakar.
- Geriye yürürken bir dizi bitince durmak. Diğerinde kalanlar da silinmiş ya da eklenmiştir.

## Kendini sına

### `ABCB` ile `BDCB`'nin en uzun ortak subsequence'i nedir?

**BCB**, uzunluk 3. İlk dizideki A ile ikincideki D dışarıda kalır.

### Yalnızca ekleme ve silmeyle KALEM'i KEMAL'e çevirmek kaç işlem sürer?

Ortak kısım L = 3 harf yerinde kalır. Silinen 5 − 3 = 2, eklenen 5 − 3 = 2, toplam **4**. Genel formül: n + m − 2L.

### Bir kelimenin en uzun palindromic subsequence'ini bu yöntemle nasıl bulursun?

Kelimeyi ters çevir ve kendisiyle LCS'ini bul. Tersten de aynı okunan bir kısım, iki yönde de aynı sırayla geçer. `KABAK` ve `KASA` için: KABAK'ta 5, KASA'da 3 (ASA).
