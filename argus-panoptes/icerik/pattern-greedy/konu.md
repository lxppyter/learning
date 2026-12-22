# Greedy

Her adımda o an en iyi görünen seçimi yapmak ve bir daha geri dönmemek. "Açgözlü" yöntem de denir. Kısa ve hızlıdır, ama her soruda doğru değildir; işin zor kısmı kod değil, seçimin **neden** doğru olduğunu göstermektir.

## Senaryo

Tuğçe'nin kültür merkezinde tek bir salon ve bir gün için altı etkinlik başvurusu var. Amaç olabildiğince **çok sayıda** etkinlik yerleştirmek.

Aklına üç kural geliyor:

- En erken **başlayanı** al.
- En **kısa** olanı al.
- En erken **biteni** al.

Üçü de mantıklı geliyor. Tuğçe küçük örneklerle denediğinde ilk ikisinin yanıldığını görüyor. Üçüncüsü ise ne denerse denesin doğru çıkıyor. Bu şans mı, yoksa gerçekten her zaman doğru mu?

## Kuralları çürütmek

**En erken başlayan:** 9–18, 10–11, 12–13. İlki alınır ve günü kapatır: 1 etkinlik. Oysa 2 mümkündü.

**En kısa:** 9–12, 11–13, 12–15. Kısa olan 11–13 alınır ve iki yandakini de engeller: 1 etkinlik. Oysa 2 mümkündü.

Tek bir karşı örnek bir kuralı çöpe atmaya yeter. Greedy bir fikrin olduğunda **ilk işin onu bozmaya çalışmak** olsun.

## En erken biten neden doğru?

En erken biten etkinlik X olsun. En iyi çözümü ele al ve onun **ilk** etkinliğini X ile değiştir. X daha erken ya da aynı anda bittiği için sonrakilerin hiçbiriyle çakışmaz. Etkinlik sayısı değişmedi. Demek ki X ile başlayan bir en iyi çözüm her zaman vardır; aynı mantık kalan etkinliklere uygulanır.

Buna exchange argument (değiş tokuş kanıtı) denir ve greedy'nin doğruluğunu göstermenin en yaygın yoludur.

| Etkinlik (bitişe göre sıralı) | Son bitiş | Karar |
|---|---|---|
| 9–10 | | al |
| 9–11 | 10 | atla |
| 10–12 | 10 | al |
| 11–13 | 12 | atla |
| 12–14 | 12 | al |
| 13–17 | 14 | atla |

**3** etkinlik. Maliyet: sıralama O(n log n) + tek geçiş.

## Greedy'nin yanıldığı yer

1, 5 ve 6 liralık paralarla 10 lira: en büyüğünden almak 6 + 1 + 1 + 1 + 1 = 5 para verir, doğrusu 5 + 5 = 2 para. 6'yı almak sonraki seçenekleri kötüleştirdi ve greedy geri dönemez.

Böyle durumlarda bütün seçenekleri hesaba katan [dynamic programming](/topics/algo-dp-climbing-stairs/) gerekir.

| | Greedy | Dynamic programming |
|---|---|---|
| Her adımda | tek seçim, kesin | bütün seçimler, en iyisi |
| Hız | genellikle O(n log n) | durum sayısı kadar |
| Doğruluk | kanıtlaman gerekir | geçiş doğruysa kendiliğinden |

## İkinci örnek: en uzağa erişim

"Her sayı o noktadan en fazla kaç adım atlayabileceğini söylüyor. Sona ulaşılır mı?" Bütün atlama yollarını denemek yerine tek bir sayı tut: **şu ana kadar erişilebilen en uzak yer**. Bulunduğun index onu aşarsa takıldın demektir.

`[2, 3, 1, 1, 4]`: en uzak 2 → 4 → sona ulaşıldı. `[3, 2, 1, 0, 4]`: en uzak hep 3'te kalır, 4. index'e ulaşılamaz.

## Nerede kullanılır

- [Dijkstra](/topics/algo-dijkstra/), [Prim](/topics/algo-prim/) ve [Kruskal](/topics/algo-kruskal/): üçü de kanıtlanmış greedy algoritmalardır.
- Huffman kodlaması: zip ve jpeg'in içindeki sıkıştırma.
- Salon, makine ve toplantı planlama.
- İşleri sunuculara dağıtırken "en boş olana ver". En iyi sonucu garanti etmez ama hızlıdır ve yeterince iyidir.

## Artıları

- Kısa, hızlı ve az bellek kullanır.
- Doğru olduğu yerde dynamic programming'e gerek bırakmaz.
- Kesin çözümü çok pahalı problemlerde iyi bir yaklaşık sonuç verir.

## Eksileri

- Geri dönmez; erken bir hata sonuna kadar taşınır.
- Doğruluğu kanıt ister, "örneklerde çalıştı" yetmez.
- Soru biraz değişince (örneğin etkinliklere kazanç eklenince) bozulabilir.

## Tuzaklar

- İlk aklına gelen kurala güvenmek. Küçük girdilerde brute force ile karşılaştırıp karşı örnek ara.
- Yanlış şeye göre sıralamak. Çakışmayanları seçerken **bitişe**, birleştirirken [başlangıca](/topics/pattern-merge-intervals/) göre sıralanır.
- Uç uca değen etkinliklerin çakışıp çakışmadığına karar vermemek.
- Kazançlı sürümde aynı kuralı kullanmak. Biri 1.000 lira, diğerleri 10 lira kazandırıyorsa "en erken biten" artık yanlıştır; dynamic programming gerekir.

## Kendini sına

### 5 çocuk ve 5 kurabiye var. Çocukların istediği en küçük boylar [1, 2, 5, 6, 7], kurabiyeler [1, 3, 4, 5, 8]. En fazla kaç çocuk mutlu olur?

İkisini de sırala, en az isteyen çocuğa **yeten en küçük** kurabiyeyi ver. 1→1, 3→2, 4 kimseye yetmez (sıradaki çocuk 5 istiyor), 5→5, 8→6. Toplam **4**.

### Greedy bir kuralın yanlış olduğunu nasıl hızlıca görürsün?

Küçük ve rastgele girdiler üretip sonucu bütün seçenekleri deneyen yavaş bir çözümle karşılaştırırım. Fark çıkarsa karşı örnek bulunmuştur. Çıkmaması kanıt değildir, ama kanıt aramaya değer olduğunu gösterir.

### Etkinlikleri en **geç başlayandan** geriye doğru seçmek de doğru mudur?

Evet. Zamanı ters çevirirsen "en geç başlayan", "en erken biten" hâline gelir. Aynı değiş tokuş kanıtı geçerlidir.
