# Reservoir sampling

Kaç eleman geleceğini **bilmeden**, akan veriden k elemanı eşit şansla seçmek. Veri saklanmaz; bellekte yalnızca seçilen k eleman durur.

## Senaryo

Emre bir sunucunun log'larından günde 100 satırı inceleme için **rastgele** seçmek istiyor. Her satırın şansı eşit olmalı.

Sorun şu: gün boyu milyonlarca satır akıyor ve gün bitmeden kaç satır geleceğini kimse bilmiyor.

- Hepsini saklayıp sonda seçmek: onlarca GB.
- İlk 100 satırı almak: hep gece yarısının log'ları.
- Her satırı %1 ihtimalle almak: bazı günler 50, bazı günler 50.000 satır.

## Fikir: yer az, herkes sırayla şansını denesin

1. İlk k elemanı doğrudan al.
2. Sonra gelen n'inci eleman için 0 ile n − 1 arasında rastgele bir sayı çek.
3. Sayı k'dan küçükse yeni eleman o yere geçer, eskisi gider. Değilse yeni eleman atlanır.

k = 1 ile bakalım. Tek bir yer var:

| Gelen | Seçilme şansı | Sonunda kalma şansı (4 eleman için) |
|---|---|---|
| 1'inci | 1 | 1 · 1/2 · 2/3 · 3/4 = **1/4** |
| 2'nci | 1/2 | 1/2 · 2/3 · 3/4 = **1/4** |
| 3'üncü | 1/3 | 1/3 · 3/4 = **1/4** |
| 4'üncü | 1/4 | **1/4** |

Erken gelen kolay girer ama çok kez yerinden olma tehlikesi yaşar. Geç gelen zor girer ama tehlike azdır. İkisi birbirini tam dengeler.

## Neden hep k/n?

n'inci eleman k/n ihtimalle girer. İçerideki birinin gitmesi için iki şey gerekir: yeni eleman girecek (k/n) **ve** onun yerine denk gelecek (1/k). Yani gitme ihtimali 1/n, kalma ihtimali (n − 1)/n.

Önceki adımda şansı k/(n − 1) idi. Yeni şansı: k/(n − 1) · (n − 1)/n = **k/n**. Herkesin şansı her an eşit.

## Kardeşi: Fisher-Yates shuffle

Bütün liste elindeyse ve onu **karıştırmak** istiyorsan aynı düşünce işe yarar: sondan başa git, her yere henüz yerleşmemiş olanlardan birini rastgele koy. n elemanın n! sıralamasının her biri eşit şanslıdır ve O(n) sürer.

Sık yapılan hata, her yer için **bütün** listeden rastgele seçmektir. 3 elemanda 3³ = 27 eşit yol olur ama 6 sıralama vardır. 27, 6'ya bölünmez; bazı sıralamalar kaçınılmaz olarak daha sık çıkar.

## Nerede kullanılır

- Log ve telemetri akışından örnek almak.
- Boyutu bilinmeyen dosyadan ya da [linked list](/topics/ds-linked-list/)'ten rastgele satır seçmek.
- Veritabanlarında tablo istatistikleri için örnek toplamak.
- Fisher-Yates: kart dağıtmak, çalma listesini karıştırmak.

## Artıları

- Tek geçiş, O(k) bellek.
- Uzunluk bilinmese de çalışır; akış nerede kesilirse kesilsin sonuç doğrudur.
- Birkaç satır kod.

## Eksileri

- Her eleman için bir rastgele sayı gerekir.
- Sonuç her çalıştırmada farklıdır; test etmek için sabit bir seed ya da çok sayıda deneme gerekir.
- Ağırlıklı seçim isteniyorsa kural değişir.

## Tuzaklar

- Rastgele sayıyı 0 ile k arasında çekmek. Aralık, **o ana kadar gelen** eleman sayısıdır.
- Aralığı bir eksik almak. n'inci eleman da sayılmalı; yoksa şansı k/(n − 1) olur.
- Seçilenlerin sırasını da rastgele sanmak. İlk gelenler kendi yerlerinde kalır; sıra önemliyse sonucu ayrıca karıştır.
- Güvenlik gereken yerde (şifre, çekiliş) sıradan rastgele sayı üreticisi kullanmak. Tahmin edilebilir; kriptografik olanı seç.

## Kendini sına

### k = 10 ve şimdiye kadar 1.000 eleman geldi. 1.001'inci elemanın girme şansı kaç?

10/1.001, yaklaşık %1.

### Akış k'dan kısa çıkarsa ne olur?

Gelenlerin hepsi seçilir. İlk adım zaten boş yer varken doğrudan alır; ek bir kontrole gerek yok.

### Bazı elemanların şansı diğerlerinin iki katı olacak ve hepsi elinde. Ne kullanırsın?

Ağırlıkların [prefix sum](/topics/pattern-prefix-sum/)'ını al, 0 ile toplam arasında rastgele bir sayı çek ve hangi aralığa düştüğünü [binary search](/topics/algo-binary-search/) ile bul.
