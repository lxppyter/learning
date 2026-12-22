# Cyclic sort

Değerleri 1'den n'e kadar olan bir array'de her elemanı **ait olduğu yere** koymak. Yerinin hangi index olduğu değerinden belli olduğu için karşılaştırmaya gerek kalmaz: O(n) süre, O(1) bellek. Asıl işi eksik ve tekrar eden sayıları bulmaktır.

## Senaryo

Burak bir konserin vestiyerinde çalışıyor. Askılar 1'den 200'e kadar numaralı, montların üstünde de numara var. Gece sonunda montlar askılara karışık asılmış.

Sıralama yapmasına gerek yok. 1 numaralı askıdaki monta bakıyor: 47. Onu 47 numaralı askıya götürüyor, orada asılı olan montu alıp geri geliyor ve onun numarasına bakıyor. 1 numaralı askıya doğru mont gelene kadar devam ediyor, sonra 2'ye geçiyor.

İş bitince dolaşıyor: 133 numaralı askıda 133 değil, ikinci bir 90 var. Demek ki 133 numaralı mont **kayıp**, 90 numara **iki kez** verilmiş.

## Kural

v değerinin yeri **v − 1** numaralı index'tir. Her index için: oradaki değer yerinde değilse, ait olduğu yere gönder ve **aynı index'te kal**; gelen yeni değere de bak.

`[3, 1, 5, 4, 2]`:

| i | Array | İşlem |
|---|---|---|
| 0 | [3, 1, 5, 4, 2] | 3'ün yeri index 2: yer değiştir |
| 0 | [5, 1, 3, 4, 2] | 5'in yeri index 4: yer değiştir |
| 0 | [2, 1, 3, 4, 5] | 2'nin yeri index 1: yer değiştir |
| 0 | [1, 2, 3, 4, 5] | 1 yerinde, ilerle |
| 1–4 | [1, 2, 3, 4, 5] | hepsi yerinde |

## İç içe döngü ama O(n)

Her yer değiştirme **en az bir** elemanı kesin yerine oturtur ve o eleman bir daha kıpırdamaz. n eleman için en fazla n − 1 yer değiştirme olabilir. Toplam O(n).

## Asıl kullanım: yerinde olmayanlar

Yerleştirme bittikten sonra array'i bir kez gez. index i'de i + 1 yoksa:

- **i + 1 eksiktir**,
- oradaki değer bir **tekrardır** ya da aralığın dışındadır.

`[4, 3, 2, 7, 8, 2, 3, 1]` yerleştirilince `[1, 2, 3, 4, 3, 2, 7, 8]` olur. Index 4'te 3, index 5'te 2 var: eksikler **5 ve 6**, tekrarlar 3 ve 2.

## İlk eksik pozitif sayı

"Sıralı olmayan, negatif de içerebilen bir array'de eksik olan en küçük pozitif sayı?" Cevap 1 ile n + 1 arasında olmak zorunda: n eleman en fazla 1..n'i doldurabilir. 1..n dışındaki değerleri görmezden gel, kalanları yerleştir, ilk boşluk cevaptır. Hash set ile O(n) bellek isteyen soru O(1) belleğe iner.

## Başka çözümlerle karşılaştırma

| Yöntem | Süre | Bellek | Array'i bozar mı? |
|---|---|---|---|
| Sırala ve bak | O(n log n) | sıralamaya bağlı | evet |
| Hash set | O(n) | O(n) | hayır |
| Cyclic sort | O(n) | O(1) | evet |
| Toplam farkı (tek eksik için) | O(n) | O(1) | hayır |

## Nerede kullanılır

- Numaralı kayıtlarda eksik ve tekrar eden numarayı bulmak: fatura, bilet, sıra numarası.
- Belleğin kısıtlı olduğu yerde permutation doğrulamak.
- Mülakatlarda "O(n) süre, O(1) bellek" istenen eksik sayı soruları.

## Artıları

- O(n) süre ve O(1) bellek bir arada.
- Karşılaştırmaya dayalı sıralamaların O(n log n) sınırına takılmaz.
- Birden çok eksiği ve tekrarı aynı anda bulur.

## Eksileri

- Yalnızca değerleri 1..n (ya da 0..n − 1) gibi dar ve bilinen bir aralıkta olan dizilerde çalışır.
- Girdiyi değiştirir.
- Değerin yanında taşınan başka bilgi varsa dikkat gerektirir.

## Tuzaklar

- `a[i] !== i + 1` olduğu sürece yer değiştirmek. Tekrar varsa iki aynı değer sonsuza kadar yer değiştirir. Doğru koşul: **gideceği yerde aynı değer yoksa**.
- Yer değiştirdikten sonra i'yi ilerletmek. Gelen elemana bakılmamış olur.
- Aralık kontrolünü unutmak. 0, negatif ya da n'den büyük değer array'in dışına yazdırır.
- Python'da `a[i], a[a[i] - 1] = …` yazmak. Sol taraf soldan sağa işlenir; a[i] önce değişirse ikinci index yanlış hesaplanır. Hedef index'i önce bir değişkene al.

## Kendini sına

### `[2, 3, 1, 8, 2, 3, 5, 1]` içinde hangi sayılar eksik?

1..8 arasında bulunanlar: 1, 2, 3, 5, 8. Eksikler **4, 6, 7**.

### Tek bir sayı eksikse neden toplam farkı daha basittir? Riski nedir?

1..n toplamı n(n + 1)/2'dir; eldeki toplamı çıkarınca eksik sayı kalır ve array bozulmaz. Riski taşmadır: 32 bit tam sayılarda n yaklaşık 65 bini geçince toplam sığmaz. XOR kullanmak bunu önler; bkz. [bit manipulation](/topics/pattern-bit-manipulation/).

### Değerler 0..n − 1 arasındaysa ne değişir?

v'nin yeri v − 1 yerine **v**'dir. Geri kalan her şey aynıdır.
