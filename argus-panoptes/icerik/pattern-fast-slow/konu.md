# Fast & slow pointers

Aynı yolda biri birer, diğeri ikişer adım atan iki işaretçi yürütmek. Yol bir döngüyse hızlı olan yavaşa mutlaka yetişir; değilse hızlı olan sona vardığında yavaş tam ortadadır. O(n) süre, O(1) bellek.

## Senaryo

Deniz bir içerik sisteminde yönlendirme kurallarını inceliyor: `/eski` → `/yeni`, `/yeni` → `/kampanya` gibi. Bir müşterinin sayfası hiç açılmıyor; tarayıcı "çok fazla yönlendirme" diyor.

Tahmini şu: zincirin bir yerinde geriye dönen bir kural var ve istek sonsuza kadar dönüyor. Ziyaret edilen her adresi bir listeye yazıp kontrol edebilir, ama kurallar milyonlarca ve bu kontrol her istekte çalışacak. Ek bellek kullanmadan anlamanın bir yolu olmalı.

Koşu pistini düşünüyor. Biri diğerinden iki kat hızlı iki koşucu dairesel pistte koşuyorsa, hızlı olan er geç arkadan yetişir. Düz yolda ise asla.

## Döngü var mı?

Yavaş 1, hızlı 2 adım atar. Yol: `1 → 2 → 3 → 4 → 5 → 3` (5'ten 3'e dönüyor).

| Adım | Yavaş | Hızlı |
|---|---|---|
| 0 | 1 | 1 |
| 1 | 2 | 3 |
| 2 | 3 | 5 |
| 3 | 4 | 4 |

Buluştular: döngü var. Yol bitseydi hızlı olan sona varırdı: döngü yok.

**Neden birbirlerini atlayamazlar?** İkisi de döngüye girdikten sonra aradaki mesafe her adımda tam **1** azalır. Birer birer azalan bir mesafe sıfırı atlayamaz.

## Döngü nerede başlıyor?

Buluştuktan sonra bir işaretçiyi başa koy, diğeri buluşma yerinde kalsın. **İkisini de birer adım** yürüt; buluştukları yer döngünün başlangıcıdır.

Örnekte: biri 1'de, diğeri 4'te. Bir adım: 2 ve 5. Bir adım: 3 ve 3. Döngü **3**'te başlıyor.

Sebebi: başlangıçtan döngünün girişine a adım, girişten buluşma yerine b adım olsun. Yavaş a + b yürüdü, hızlı bunun iki katını. Aradaki fark olan a + b, döngünün tam katıdır. Yani buluşma yerinden a adım daha atmak, girişe geri getirir; baştan a adım atmak da.

## Ortayı bulmak

Hızlı sona vardığında yavaş yolun yarısındadır. Uzunluğu önceden bilmeye ve listeyi iki kez gezmeye gerek kalmaz. [Linked list](/topics/ds-linked-list/)'i ikiye bölüp sıralamak ya da palindrom kontrolü yapmak için ilk adım budur.

## Liste olmayan yerde

"Her adımda bir sonraki tek bir değere gidiyorum" diyebildiğin her yerde aynı yöntem çalışır:

- **Mutlu sayı:** rakamların karelerini topla, tekrarla. 19 → 82 → 68 → 100 → 1. Ya 1'e ulaşır ya döngüye girer.
- **Tekrar eden sayıyı bulmak:** 1..n arası değerler içeren n + 1 uzunlukta bir dizide `i → a[i]` bir yol tanımlar. Tekrar eden değer, döngünün girişidir.

## Nerede kullanılır

- Yönlendirme, bağlı kayıt ve referans zincirlerinde döngü bulmak.
- Rastgele sayı üreteçlerinin kaç adımda kendini tekrar ettiğini ölçmek.
- Büyük sayıları çarpanlarına ayıran Pollard rho algoritması.
- Linked list'in ortasını ve sondan k'ıncı elemanını bulmak.

## Artıları

- O(1) bellek; ziyaret edilenleri saklamaz.
- Uzunluğu bilmeden, tek geçişte çalışır.
- Hem döngüyü hem başlangıcını hem uzunluğunu verebilir.

## Eksileri

- Yalnızca her noktadan **tek** bir sonraki noktaya gidilen yollarda çalışır; genel graph'ta değil.
- Neden doğru olduğu ilk bakışta anlaşılmaz.
- Bellek sorun değilse hash set daha okunaklıdır.

## Tuzaklar

- Hızlı ilerletmeden önce `fast` **ve** `fast.next` kontrolünü yapmamak. Tek uzunluklu listede hata verir.
- Karşılaştırmayı ilerletmeden önce yapmak. İkisi de baştan başladığı için hemen "döngü var" der.
- Değerleri karşılaştırmak. Aynı değerde iki farklı node olabilir; node'un **kendisini** karşılaştır.
- Çift uzunlukta "orta"nın hangisi olduğunu netleştirmemek. `[1, 2, 3, 4]`'te klasik sürüm 3'ü verir, bazı sorular 2'yi ister.

## Kendini sına

### Hızlı işaretçi 2 yerine 3 adım atsa yine çalışır mı?

Mesafe her adımda 2 azalır ve 1'den −1'e atlayabilir, yani birbirlerini ıskalayabilirler. Yine de döngü boyunca dolaştıkça çoğu durumda sonunda buluşurlar, ama garantiyi göstermek zorlaşır ve kazanç yoktur. 1 ve 2 hızları en basit ve güvenli seçimdir.

### Döngünün uzunluğunu nasıl bulursun?

Buluştuktan sonra birini sabit tutup diğerini birer adım yürütürüm; tekrar buluşana kadar attığı adım sayısı döngünün uzunluğudur.

### `[1, 3, 4, 2, 2]` dizisinde tekrar eden sayıyı bu yöntemle bul.

Yol: 0 → a[0] = 1 → a[1] = 3 → a[3] = 2 → a[2] = 4 → a[4] = 2 → … Döngü 2 → 4 → 2. Giriş **2**: tekrar eden sayı.
