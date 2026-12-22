# Binary search on answer

Cevabı hesaplamak yerine **tahmin edip kontrol etmek**. "Bu değer yeter mi?" sorusu bir noktaya kadar hayır, ondan sonra hep evet ise, sınır [binary search](/topics/algo-binary-search/) ile bulunur. Ortada sıralı bir array olması gerekmez.

## Senaryo

Özge bir kargo firmasında çalışıyor. Bantta sırayla duran paketler var: `[3, 2, 2, 4, 1, 4]` ton. Hepsi **3 günde** ve bu sırayla taşınacak. Özge en küçük yeterli kamyonu kiralamak istiyor.

Doğrudan bir formül arıyor, bulamıyor. Toplam 16, üçe bölünce 5,3; ama paketler bölünemez, o yüzden 6 tonluk kamyonun yetip yetmeyeceği belli değil.

Sonra soruyu ters çeviriyor: "6 tonluk kamyonla kaç günde biter?" Bunu hesaplamak çok kolay: sığdığı kadar yükle, sığmayınca yeni güne geç. Zor olan soruyu, kolay bir sorunun birkaç kez sorulmasına çevirdi.

## Hayır hayır hayır evet evet

Kamyon büyüdükçe gün sayısı ya aynı kalır ya azalır. Asla artmaz. Demek ki cevaplar şöyle dizilir:

| Kapasite | 4 | 5 | 6 | 8 | 9 |
|---|---|---|---|---|---|
| Gün | 5 | 4 | 3 | 3 | 2 |
| 3 günde biter mi? | hayır | hayır | **evet** | evet | evet |

Aradığımız, ilk "evet". Bu, sıralı array'de lower bound aramakla **aynı** sorudur.

## Üç parça

1. **Aralık:** cevap en az ve en çok kaç olabilir?
   Burada en az 4 (en ağır paket sığmalı), en çok 16 (hepsi tek günde).
2. **Kontrol:** verilen bir değer yeterli mi? Evet ya da hayır döndüren bir fonksiyon.
3. **Arama:** ilk "evet"i bul.

| lo | hi | mid | 3 günde biter mi? | Sonuç |
|---|---|---|---|---|
| 4 | 16 | 10 | evet | hi = 10 |
| 4 | 10 | 7 | evet | hi = 7 |
| 4 | 7 | 5 | hayır | lo = 6 |
| 6 | 7 | 6 | evet | hi = 6 |

lo = hi = **6**. Özge'nin 13 ihtimali tek tek denemesi gerekmedi; 4 kontrol yetti.

## Maliyet

Aralığın büyüklüğü R, kontrolün maliyeti O(n) ise toplam **O(n log R)**. Aralık 1 milyar olsa bile yalnızca 30 kontrol yapılır.

## Nasıl tanınır?

Soruda şu kalıplardan biri geçiyorsa aklına gelsin:

- "**En küçük** … öyle ki … yeterli olsun" (kapasite, hız, süre).
- "**En büyük** … öyle ki … hâlâ mümkün olsun" (aralarındaki en küçük mesafeyi büyütmek).
- "En **büyüğü** mümkün olduğunca **küçük** yap" (işi işçilere bölmek).

Ve şu iki şart sağlanmalı: cevabı **bulmak** zor ama **kontrol etmek** kolay; kontrol yalnızca bir kez taraf değiştiriyor.

## Nerede kullanılır

- Kapasite planlama: istek süresini 200 ms altında tutan en az sunucu sayısı.
- `git bisect`: hatayı getiren ilk commit. Aralık commit'ler, kontrol testler.
- Video kalitesi ve sıkıştırma: dosyayı 10 MB altında tutan en yüksek kalite.
- Root alma ve denklem çözme: kontrol, f(x) ile hedefi karşılaştırmaktır.

## Artıları

- Formülü olmayan sorulara basit bir çözüm verir.
- Çok geniş aralıklarda bile birkaç on kontrol yeterlidir.
- Kontrol fonksiyonu ayrı yazılır ve ayrı test edilir.

## Eksileri

- Kontrol tek yönlü değilse çalışmaz.
- Kontrol pahalıysa toplam süre yine büyür.
- Tek yönlü olduğunu göstermek sana kalır; kod bunu söylemez.

## Tuzaklar

- Alt sınırı yanlış seçmek. Kapasite en ağır paketten küçük başlarsa kontrol o paketi hiç yükleyemez.
- "İlk evet" ararken `hi = mid − 1` yazmak. mid cevabın kendisi olabilir; `hi = mid` olmalı.
- "**Son** evet" ararken mid'i aşağı yuvarlamak. `lo = mid` ile birlikte sonsuz döngü olur; mid'i yukarı yuvarla: `lo + (hi − lo + 1) / 2`.
- Ondalıklı cevaplarda `lo < hi` ile döngü kurmak. Kayan noktada eşitlik gelmeyebilir; sabit sayıda (örneğin 100) tur yap.

## Kendini sına

### Yukarıdaki paketler 4 günde taşınacak olsa en küçük kapasite kaçtır?

Tabloya göre 5 tonluk kamyon 4 günde bitiriyor, 4 tonluk 5 günde. Cevap **5**.

### 8 çiftlik evi sıralı konumlarda duruyor ve 3 baz istasyonu kurulacak. İstasyonlar arası en küçük mesafeyi en büyük yapmak istiyorsun. Kontrol fonksiyonun ne olur?

"Aralarında en az d mesafe olacak şekilde 3 istasyon yerleştirilebilir mi?" İlk eve koy, sonra her seferinde son istasyondan en az d uzaktaki ilk eve koy; 3'e ulaştıysan evet. d büyüdükçe cevap evet'ten hayır'a döner; **son evet**'i ararım.

### Bu yöntem "cevap tam olarak 7 mi?" sorusunda neden işe yaramaz?

Binary search'ün her adımda yarıyı atabilmesi için "hayır" cevabının hangi yöne gidileceğini söylemesi gerekir. "Tam 7 mi?" sorusunun hayır'ı büyük mü küçük mü olduğunu söylemez. Soruyu "en az 7 mi?" gibi tek kez taraf değiştiren bir soruya çevirmek gerekir.
