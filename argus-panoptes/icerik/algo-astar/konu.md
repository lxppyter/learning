# A*

Tek bir hedefe giden en kısa yolu, hedefin nerede olduğuna dair bir **tahmin** kullanarak bulmak. [Dijkstra](/topics/algo-dijkstra/) ile aynı koddur; tek farkı, sıradaki node'u "geldiğim yol + kalan yol tahmini" ile seçmesidir. "A yıldız" diye okunur.

## Senaryo

Sinan bir strateji oyununda birimlere yol bulduruyor. Dijkstra doğru sonuç veriyor, ama oyuncu birimi **sağa** gönderdiğinde algoritma sola, yukarıya, aşağıya da aynı hevesle bakıyor. 200 birim aynı anda yürüyünce oyun takılıyor.

Haritaya bakan bir insan öyle yapmaz: hedefin yönüne doğru yürür, engel çıkarsa etrafından dolaşır. Sinan algoritmaya bu yön duygusunu vermek istiyor; ama en kısa yolu bulma garantisini kaybetmeden.

## Tek formül: f = g + h

- **g(n)**: başlangıçtan n'ye kadar gerçekten harcanan maliyet.
- **h(n)**: n'den hedefe kalan maliyetin tahmini (heuristic).
- **f(n) = g(n) + h(n)**: n'den geçen yolun tahmini toplam boyu.

Dijkstra her adımda en küçük g'yi seçer. A* en küçük **f**'yi seçer. h her yerde 0 olursa A*, Dijkstra'ya dönüşür.

## Izgarada tahmin

Yalnızca dört yöne hareket varsa kalan yol için doğal tahmin Manhattan uzaklığıdır: satır farkı + sütun farkı. Engelleri yok sayar, bu yüzden gerçek yoldan **asla uzun değildir**.

Sekiz yön serbestse Manhattan fazla tahmin eder; çaprazları da hesaba katan bir uzaklık gerekir. Haritada ise kuş uçuşu uzaklık kullanılır.

## Küçük bir örnek

`S` başlangıç, `H` hedef, `#` duvar:

```
S . .
# # .
. . H
```

| Adım | Seçilen | g | h | f |
|---|---|---|---|---|
| 1 | S (0,0) | 0 | 4 | 4 |
| 2 | (0,1) | 1 | 3 | 4 |
| 3 | (0,2) | 2 | 2 | 4 |
| 4 | (1,2) | 3 | 1 | 4 |
| 5 | H (2,2) | 4 | 0 | 4 |

f hep 4 kaldı: tahmin mükemmeldi ve algoritma hiçbir yanlış hücreye bakmadı. Duvarlar yolu uzattığında f büyür ve A* başka seçenekleri denemeye başlar.

## Tahmin ne kadar iyi olmalı?

| Tahmin | Sonuç |
|---|---|
| h = 0 | Dijkstra: doğru ama yavaş |
| h ≤ gerçek kalan yol | doğru, ve ne kadar yakınsa o kadar hızlı |
| h > gerçek kalan yol | hızlı olabilir, ama en kısa yolu **kaçırabilir** |

Gerçeği asla aşmayan tahmine admissible denir. En kısa yol garantisinin şartı budur.

Daha güçlü bir şart da var: bir adım atınca tahmin, o adımın maliyetinden fazla düşmemeli (consistent). Bu sağlanırsa her node en fazla bir kez işlenir. Manhattan ve kuş uçuşu uzaklıkları ikisini de sağlar.

## Nerede kullanılır

- Oyunlarda karakter ve birim hareketi.
- Robotlar ve depo araçları için rota planlama.
- Navigasyon: kuş uçuşu uzaklık tahminiyle, çoğu zaman ön hesaplamayla birlikte.
- Bulmaca çözme: 15 taş bulmacasında taşların yerlerine uzaklığı tahmin olarak kullanılır.

## Artıları

- İyi bir tahminle Dijkstra'dan çok daha az node'a bakar.
- Tahmin gerçeği aşmıyorsa en kısa yolu garanti eder.
- Tahmini değiştirerek hız ile doğruluk arasında ayar yapılabilir.

## Eksileri

- Bekleyen ve görülen node'ların hepsini bellekte tutar.
- İyi bir tahmin bulmak probleme özeldir.
- Tek hedefe yöneliktir; bütün hedefler gerekiyorsa Dijkstra daha uygundur.

## Tuzaklar

- Fazla tahmin eden bir h kullanmak. Yol bulunur, kısa görünür, ama en kısa olmayabilir ve fark edilmez.
- Maliyetle tahmini farklı birimlerde tutmak. g dakika, h kilometre ise toplamları anlamsızdır.
- Hedef görüldüğü an durmak. Hedef heap'ten **çıktığında** durulmalı; ilk görüldüğünde daha ucuz bir yol bekliyor olabilir.
- Yol yoksa bütün haritanın gezileceğini unutmak. Oyunlarda bakılacak node sayısına üst sınır konur.

## Kendini sına

### (2, 3) hücresinden (7, 1) hedefine dört yönlü ızgarada Manhattan tahmini kaçtır?

|7 − 2| + |1 − 3| = 5 + 2 = **7**.

### Haritada bazı hücreler "yol" ve normalin yarısı maliyetli (0,5). Manhattan tahmini hâlâ güvenli mi?

Hayır. 10 hücrelik yol, 5'e mal olabilir; Manhattan 10 der ve gerçeği aşar. Tahmini **en ucuz** hücrenin maliyetiyle çarpmak gerekir: 0,5 × Manhattan.

### Tahmini bilerek 1,5 ile çarpmak ne kazandırır, ne kaybettirir?

Arama hedefe daha kararlı gider ve daha az node'a bakar. Karşılığında bulunan yol en kısa yoldan daha uzun olabilir; en fazla 1,5 katı. Buna weighted A* denir ve oyunlarda sık yapılan bilinçli bir takastır.
