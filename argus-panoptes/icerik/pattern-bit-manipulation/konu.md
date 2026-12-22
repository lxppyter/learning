# Bit manipulation

Sayıları ikilik yazılışlarındaki tek tek bitler üzerinden işlemek. 32 tane evet/hayır bilgisini tek bir sayıda tutar, bütün bir kümeyi tek işlemle karşılaştırır ve bazı soruları ek bellek kullanmadan çözer.

## Senaryo

Barış bir dosya paylaşım uygulamasında izinleri tutuyor. Her kullanıcı ve dosya çifti için okuma, yazma, çalıştırma, paylaşma… 8 ayrı evet/hayır sütunu var. 50 milyon satırda bu sütunlar hem yer kaplıyor hem de "okuma ve yazması olanlar" sorgusunu uzatıyor.

Linux'un dosya izinlerine bakınca başka bir yol görüyor: `chmod 6`. 6, ikilik yazılışıyla **110**: okuma var, yazma var, çalıştırma yok. Üç bilgi tek bir rakamda. Barış'ın 8 sütunu tek bir byte'a sığar.

## Altı işlem

| İşlem | Anlamı | Örnek (6 = 110, 3 = 011) |
|---|---|---|
| `a & b` | ikisinde de 1 | 010 = 2 |
| `a \| b` | en az birinde 1 | 111 = 7 |
| `a ^ b` (XOR) | yalnızca birinde 1 | 101 = 5 |
| `~a` | hepsini ters çevir | … |
| `a << k` | k sola kaydır, 2ᵏ ile çarp | 6 << 1 = 12 |
| `a >> k` | k sağa kaydır, 2ᵏ'ye böl | 6 >> 1 = 3 |

## Flag'lerle çalışmak

Her özelliğe bir bit ver: okuma `1 << 0`, yazma `1 << 1`, çalıştırma `1 << 2`. Bu sayılara mask (maske) denir.

| Yapmak istediğin | Kod |
|---|---|
| Ekle | `izin \| YAZMA` |
| Çıkar | `izin & ~YAZMA` |
| Tersine çevir | `izin ^ YAZMA` |
| Var mı? | `(izin & YAZMA) != 0` |
| İkisi birden var mı? | `(izin & M) == M` |

## XOR'un iki özelliği

- **a ^ a = 0**: bir sayı kendisini yok eder.
- **a ^ 0 = a**: sıfır etkisizdir.

Sırası da önemsizdir. Her sayının iki kez, yalnızca birinin **tek** kez geçtiği bir array'de hepsini XOR'la: çiftler birbirini yok eder, geriye tek kalan çıkar.

`[4, 1, 2, 1, 2]`:

| Gelen | Birikim |
|---|---|
| 4 | 100 = 4 |
| 1 | 101 = 5 |
| 2 | 111 = 7 |
| 1 | 110 = 6 |
| 2 | 100 = **4** |

O(n) süre, O(1) bellek. [Hash table](/topics/ds-hashmap/) ile aynı soru O(n) bellek isterdi.

## En sağdaki 1

- `x & (x − 1)`: en sağdaki 1'i **siler**. 1100 & 1011 = 1000.
- `x & −x`: yalnızca en sağdaki 1'i **bırakır**. 1100 → 0100. [Fenwick tree](/topics/ds-fenwick-tree/)'nin temeli budur.

Birincisinden iki sonuç çıkar:

- **1'leri saymak:** x sıfır olana kadar sil, kaç kez sildiğini say. Bit sayısı kadar değil, 1 sayısı kadar adım.
- **2'nin kuvveti mi?** Tek bir 1'i vardır; silince sıfır kalır: `x > 0 && (x & (x − 1)) == 0`.

## Bir sayı, bir kümedir

3 elemanlı {A, B, C} için 0'dan 7'ye her sayı bir subset'tir: 5 = 101 → {A, C}. Bütün subset'leri gezmek, 0'dan 2ⁿ − 1'e saymaktan ibarettir. İki kümenin kesişimi `&`, birleşimi `|` olur. 20 elemana kadar [backtracking](/topics/pattern-backtracking/) yerine pratik bir seçenektir.

## Nerede kullanılır

- İzin ve özellik flag'leri: Linux dosya izinleri, veritabanı seçenekleri.
- Ağ: IP adresinin hangi alt ağda olduğunu `adres & mask` söyler.
- Bitmap index ve bloom filter: milyarlarca evet/hayır bilgisini küçük yerde tutmak.
- Satranç motorları: 64 karelik tahta tek bir 64 bit sayıdır.

## Artıları

- 32 ya da 64 bilgiyi tek sayıda tutar.
- Bütün kümeyi tek makine komutuyla karşılaştırır.
- Bazı soruları ek bellek olmadan çözer.

## Eksileri

- Okunması zordur; isimlendirilmiş sabitler olmadan anlaşılmaz.
- Eleman sayısı 32 ya da 64 ile sınırlıdır; fazlası için bitset gerekir.
- Veritabanında tek bir bit için index kurmak zordur; ayrı sütun çoğu zaman daha kullanışlıdır.

## Tuzaklar

- Öncelik sırası. C, Java ve JavaScript'te `x & 1 == 0`, `x & (1 == 0)` olarak okunur. Her zaman parantez koy.
- JavaScript'te bit işlemlerinin sayıyı **32 bite** kırpması. `2 ** 32 | 0` sonucu 0'dır; büyük sayılar için `BigInt` kullan.
- `1 << 31`'in işaretli 32 bit sayıda **negatif** olması.
- Negatif sayılarda sağa kaydırma. `>>` işareti korur, `>>>` (JavaScript, Java) sıfırla doldurur.

## Kendini sına

### 40 sayısı ikilik olarak 101000. `x & (x − 1)` ve `x & −x` kaçtır?

39 = 100111. 101000 & 100111 = 100000 = **32**. En sağdaki 1'in değeri 1000 = **8**.

### 0'dan n'e kadar sayılardan biri eksik. XOR ile nasıl bulursun?

0'dan n'e bütün sayıları ve array'deki bütün sayıları XOR'la. Array'de olanlar iki kez geçer ve yok olur, eksik olan tek kalır. Toplama yöntemindeki taşma riski yoktur.

### Bir array'de iki sayı tek kez, diğerleri ikişer kez geçiyor. İkisini nasıl bulursun?

Hepsinin XOR'u a ^ b'dir. Sıfır değildir; içindeki 1 olan herhangi bir bitte a ile b **farklıdır**. En sağdaki 1'i al ve sayıları o biti 1 olanlar ve olmayanlar diye ikiye ayır. a bir gruba, b diğerine düşer; çiftler aynı grupta kalır. Her grubu kendi içinde XOR'la.
