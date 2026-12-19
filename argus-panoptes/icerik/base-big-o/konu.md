# Big-O

Girdi büyüdükçe bir kodun **ne kadar yavaşladığını** tek bir ifadeyle anlatmak. Saniyeleri değil, büyümenin şeklini ölçer; iki çözümü çalıştırmadan karşılaştırmanı sağlar.

## Senaryo

Defne'nin yazdığı sayfa, aynı e-postayla iki kez kayıt olan kullanıcıları buluyor. 100 kullanıcıyla denedi: anında açıldı.

Site büyüdü, kullanıcı sayısı 100.000 oldu. Sayfa artık açılmıyor.

Kod değişmedi, sunucu da aynı. Defne her kullanıcıyı diğer **bütün** kullanıcılarla karşılaştırıyordu. 100 kullanıcıda bu 5.000 karşılaştırmaydı, 100.000 kullanıcıda **5 milyar**.

Kullanıcı sayısı 1.000 katına çıktı, iş 1 milyon katına.

## Neyi sayıyoruz?

Süreyi değil **adımı**. Saniye bilgisayara göre değişir, adım sayısı değişmez. Girdinin büyüklüğüne n der, adım sayısının n ile nasıl büyüdüğüne bakarız.

```
her i için:            ← n kez
    her j > i için:    ← ortalama n/2 kez
        karşılaştır
```

Toplam n · (n − 1) / 2 adım. Big-O bunu sadeleştirip **O(n²)** der.

## İki sadeleştirme

1. **Sabit çarpanlar düşer.** 3n adım da 100n adım da O(n)'dir. Girdi iki katına çıkınca ikisi de iki kat yavaşlar.
2. **En hızlı büyüyen kalır.** n² + 50n + 1000 için n = 1.000.000 olduğunda n² toplamın neredeyse tamamıdır: O(n²).

## Sık görülenler

| Big-O | Adı | n = 1.000 | n = 1.000.000 | Örnek |
|---|---|---|---|---|
| O(1) | sabit | 1 | 1 | array'de index'e erişmek |
| O(log n) | logaritmik | 10 | 20 | [binary search](/topics/algo-binary-search/) |
| O(n) | doğrusal | 1.000 | 1 milyon | listeyi bir kez gezmek |
| O(n log n) | | 10.000 | 20 milyon | [merge sort](/topics/algo-merge-sort/) |
| O(n²) | karesel | 1 milyon | 1 trilyon | iki iç içe döngü |
| O(2ⁿ) | üstel | 302 basamaklı bir sayı | – | bütün subset'ler |

**log n**, bir sayıyı kaç kez ikiye bölünce 1'e ineceğidir. 1.000 → 500 → 250 … yaklaşık 10 adım. Her adımda kalanın yarısını eleyen her yöntem O(log n)'dir.

## Koda bakıp söylemek

- **Arka arkaya** gelen işler toplanır: iki ayrı döngü O(n + n) = O(n).
- **İç içe** işler çarpılır: n kez dönen döngünün içinde O(n) iş varsa O(n²).
- **Yarıya inen** döngü: `i = i / 2` ya da `i = i * 2` görürsen O(log n).
- **İki ayrı girdi** varsa ikisini de yaz: O(n · m). İkisine de n demek bilgiyi gizler.
- **Recursive kod** için: kaç çağrı yapılıyor × her çağrıda ne kadar iş var?

İç içe iki döngü her zaman O(n²) değildir. [Sliding window](/topics/pattern-sliding-window/)'da içteki döngü toplamda n kezden fazla ilerleyemez; bütünü O(n)'dir.

## En kötü, ortalama, amortized

- **Worst case:** en şanssız girdi. Söylenmediyse kastedilen budur.
- **Average case:** tipik girdi. [Hash table](/topics/ds-hashmap/) araması ortalama O(1), en kötü O(n).
- **Amortized:** tek bir işlem pahalı olabilir ama çok sayıda işleme yayılınca ucuzdur. [Dinamik array](/topics/ds-array/)'in sonuna eklemek böyledir.

## Bellek de sayılır

Space complexity, girdinin **dışında** kullanılan bellektir. Defne gördüğü e-postaları bir set'e koyarsa her kullanıcıya bir kez bakar: süre O(n²)'den O(n)'e iner, karşılığında O(n) bellek harcar. Mülakatlardaki pek çok iyileştirme bu takastır.

Recursive çağrılar da bellek kullanır: n derinliğe inen bir fonksiyon O(n) yer tutar.

## Nerede kullanılır

- İki çözümden hangisinin büyük veride ayakta kalacağını önceden görmek.
- Mülakatta "bunun complexity'si ne?" sorusuna cevap vermek.
- Veritabanında index'in neden gerektiğini anlamak: O(n) tarama yerine O(log n) arama.

## Artıları

- Bilgisayardan ve dilden bağımsızdır.
- Kodu yazmadan önce karar vermeyi sağlar.
- Herkesin aynı dili konuşmasını sağlar.

## Eksileri

- Küçük girdilerde yanıltabilir: n = 10 için O(n²) daha hızlı çalışabilir.
- Sabit çarpanları gizler; aynı Big-O'ya sahip iki kod arasında 10 kat fark olabilir.

## Tuzaklar

- Hazır fonksiyonun maliyetini saymamak. Döngü içinde `liste.contains(x)` çağırmak O(n²)'dir.
- Döngüde string birleştirmek. Her seferinde yeni bir kopya oluşabilir; toplamı O(n²)'ye çıkar. Bkz. [string](/topics/base-string/).
- Sıralamayı unutmak. Başta sıraladıysan çözümün en az O(n log n)'dir.
- Big-O'yu süre sanmak. O(n) olan kod, O(n²) olandan her girdide hızlı demek değildir; **yeterince büyük** girdide hızlıdır.

## Kendini sına

### Dıştaki döngü n kez dönüyor, içteki `j`'yi 1'den başlatıp her adımda ikiye katlıyor. Big-O nedir?

İçteki döngü log n kez döner. Toplam **O(n log n)**.

### O(n) çalışan bir kod 1 milyon elemanda 2 saniye sürüyor. 5 milyon elemanda ne beklersin? O(n²) olsaydı?

O(n)'de girdi 5 katına çıkınca süre de 5 katına çıkar: yaklaşık **10 saniye**. O(n²)'de 25 katına çıkar: yaklaşık **50 saniye**.

### Bir listeyi sıralayıp sonra bir kez geziyorsun. Toplam Big-O nedir?

O(n log n) + O(n). En hızlı büyüyen kalır: **O(n log n)**.
