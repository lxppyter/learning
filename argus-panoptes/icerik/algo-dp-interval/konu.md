# Interval DP

Cevabı **kısa aralıklardan uzun aralıklara** doğru kurmak. Bir parçayı nereden böleceğine ya da iki ucuna ne yapacağına karar verdiğin sorularda kullanılır.

## Senaryo

Emre'nin kereste atölyesinde 10 metrelik bir kalas 2, 4 ve 7. metrelerden kesilecek. Makine her kesimde, **o anda elindeki parçanın boyu** kadar ücret yazıyor.

Emre soldan başlıyor: 10'luk parçayı 2'den kesiyor (10), kalan 8'liği 4'ten (8), kalan 6'lığı 7'den (6). Toplam 24.

Önce 4'ten kesseydi 10 + 4 + 6 = **20** öderdi. Aynı üç kesim, farklı sıra. Üç kesimin 6 sırası var; 20 kesimin sırası ise milyarlarca kere milyar.

## Doğru soru: ilk kesim nerede?

İlk kesimi nereden yaparsan yap, geriye **birbirinden bağımsız** iki parça kalır. Soldakinin en ucuz kesimi sağdakini etkilemez.

Uçları da noktalara ekle: `0, 2, 4, 7, 10`. `f(i, j)`, i'nci nokta ile j'nci nokta arasındaki parçayı tamamen kesmenin en düşük ücreti olsun:

`f(i, j) = parçanın boyu + en küçük (f(i, k) + f(k, j))`, k: aradaki bir nokta

Arada nokta yoksa kesilecek bir şey de yoktur: 0.

## Kısadan uzuna doldurmak

Uzun parçanın cevabı kısa parçalara dayanır. Bu yüzden tablo satır satır değil, **uzunluk uzunluk** dolar:

| Parça | Seçenekler | Ücret |
|---|---|---|
| 0–4 | 2 | 4 |
| 2–7 | 4 | 5 |
| 4–10 | 7 | 6 |
| 0–7 | 2: 0 + 5, 4: 4 + 0 | 7 + 4 = 11 |
| 2–10 | 4: 0 + 6, 7: 5 + 0 | 8 + 5 = 13 |
| 0–10 | 2: 0 + 13, 4: 4 + 6, 7: 11 + 0 | 10 + 10 = **20** |

n² kadar parça, her biri için en fazla n seçenek: O(n³). n 300–500 civarıysa yetişir.

## Uçlara bakan çeşidi

Bazı sorularda aradan bölmek gerekmez; iki uca bakmak yeter. "KAYMAK" kelimesinden harf silerek elde edilen en uzun palindrome?

- Uçlar aynıysa ikisi de içeri girer: `f(i, j) = f(i+1, j−1) + 2`
- Farklıysa en az biri dışarıda kalır: `f(i, j) = max(f(i+1, j), f(i, j−1))`

KAYMAK → KAYAK: **5**. Burada seçenek sayısı sabit olduğu için süre O(n²)'dir.

## Son hareketi düşünmek

Bazen "ilk hangisi?" sorusu parçaları birbirine bağlar. Balon patlatma sorusunda bir balon patlayınca komşular değişir; iki taraf artık bağımsız değildir.

O zaman tersini sor: **en son** hangi balon patlayacak? O ana kadar iki taraf birbirine hiç dokunmaz. Interval DP'de takılınca ilk denenecek şey budur.

## Nerede kullanılır

- Matrix çarpımlarının sırasını seçmek: sonuç aynı, işlem sayısı çok farklı.
- Veritabanlarında join sırasını seçen optimizer'lar benzer bir fikir kullanır.
- Doğal dil işlemede cümlenin yapısını çıkarmak (CYK).
- İki oyunculu "uçtan taş al" oyunları.

## Artıları

- Üstel sayıda sırayı O(n³)'te tarar.
- Aynı kalıp bölme, birleştirme ve iki uçtan seçme sorularını çözer.
- Tablo kısadan uzuna dolduğu için recursion gerekmez.

## Eksileri

- O(n³) yalnızca birkaç yüz elemana yetişir.
- O(n²) bellek ister.
- Kuralı bulmak, kodlamaktan zordur.

## Tuzaklar

- Tabloyu satır satır, yukarıdan aşağı doldurmak. `f(k, j)` daha hesaplanmamış olur. Uzunluğa göre ya da `i`'yi sondan başa doğru gez.
- Uçları (0 ve toplam boy) eklemeyi unutmak.
- Kesim noktalarının sıralı geldiğini sanmak.
- Her adımda en ortadan kesmenin en iyisi olduğuna güvenmek. Çoğu zaman yakın sonuç verir, her zaman en iyisini vermez.

## Kendini sına

### 3 kesim noktası için kaç tane parça (i, j) vardır?

Uçlarla birlikte 5 nokta, 5 × 4 / 2 = **10** parça. Dördünün içinde kesim noktası yoktur, cevapları 0'dır; altısı hesaplanır.

### Palindrome sorusunu longest common subsequence ile çözebilir misin?

Evet. Kelime ile **tersinin** [longest common subsequence](/topics/algo-dp-lcs/)'i aynı cevabı verir: KAYMAK ile KAMYAK → 5.

### Kesim ücreti sabit olsaydı (her kesim 10 lira) ne değişirdi?

Sıra hiç önemli olmazdı: kesim sayısı × 10. Ücret parçanın boyuna bağlı olduğu için sıra önemli.
