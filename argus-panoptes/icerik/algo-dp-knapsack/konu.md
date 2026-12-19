# Knapsack

Sınırlı kapasiteye sığan **en değerli** seçimi bulmak. Her eşya için "al" ve "bırak" ihtimallerini karşılaştırır. n eşya ve W kapasite için O(n · W).

## Senaryo

Baran yürüyüşe çıkıyor. Çantası 6 kg taşıyor. Her eşyaya ne kadar işine yarayacağına göre puan vermiş:

| Eşya | Ağırlık | Değer | Değer / kg |
|---|---|---|---|
| Çadır | 4 | 7 | 1,75 |
| Uyku tulumu | 3 | 5 | 1,67 |
| Ocak | 3 | 5 | 1,67 |
| Lamba | 1 | 1 | 1 |

Aklına gelen ilk yol, kilosu en değerli olandan başlamak: çadır, ardından sığan tek şey olan lamba. Toplam **8**. Oysa çadırı evde bırakıp tulum ile ocağı alsaydı toplam **10** olurdu.

Çadır tek başına en iyi seçim, ama çantada tulumla ocağın yerini kapatıyor.

## Her eşya için tek soru

4 eşyanın 2⁴ = 16 seçimi var; 40 eşyada bu sayı **1 trilyonu** geçer. Seçimleri gezmek yerine eşyaları sırayla ele alır, her birine tek soru sorarız: **almak mı, bırakmak mı?**

- **Durum:** f(i, w) = ilk i eşyayla, w kg kapasitede ulaşılabilen en yüksek değer.
- **Geçiş:** bırakırsan f(i−1, w); alırsan değer + f(i−1, w − ağırlık). Büyüğü kazanır.
- **Başlangıç:** hiç eşya yokken her kapasitede 0.
- **Cevap:** f(n, W).

| | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| Çadır (4 kg, 7) | 0 | 0 | 0 | 0 | 7 | 7 | 7 |
| + Tulum (3 kg, 5) | 0 | 0 | 0 | 5 | 7 | 7 | 7 |
| + Ocak (3 kg, 5) | 0 | 0 | 0 | 5 | 7 | 7 | **10** |
| + Lamba (1 kg, 1) | 0 | 1 | 1 | 5 | 7 | 8 | **10** |

Ocak satırının son hücresi: bırakırsak 7, alırsak 5 + (3 kg'ın en iyisi) 5 = 10.

## Hangi eşyalar seçildi?

Son hücreden yukarı çık. Değer bir üst satırla **aynıysa** o eşya alınmamıştır. **Farklıysa** alınmıştır; ağırlığını düş ve devam et.

10 → lamba satırı ile ocak satırı aynı: lamba yok. Ocak satırı 10, tulum satırı 7: ocak var, 3 kg kaldı. 3 kg'da tulum satırı 5, çadır satırı 0: tulum var. Çanta doldu.

## Tek satırla yazmak ve ters döngü

Her satır yalnızca bir öncekine baktığı için tek satır yeter. Ama kapasiteleri **büyükten küçüğe** gezmek şartıyla.

Neden? Yalnızca tulum olsun, kapasite 6. Küçükten büyüğe gezersek:

- 3 kg'da: tulumu al, 5.
- 6 kg'da: 5 + f(3) = 5 + 5 = **10**. Ama f(3) az önce güncellendi ve tulumu zaten içeriyor. Aynı tulumu iki kez aldık.

Büyükten küçüğe gezince f(6) hesaplanırken f(3) hâlâ **eski** satırdaki değerdir. Her eşya en fazla bir kez kullanılır.

| Döngü yönü | Anlamı | Adı |
|---|---|---|
| büyükten küçüğe | her eşyadan en fazla bir tane | 0/1 knapsack |
| küçükten büyüğe | her eşyadan istediğin kadar | unbounded knapsack, [coin change](/topics/algo-dp-coin-change/) |

## Başka kılıkta knapsack

"Bu sayılar toplamları eşit iki gruba ayrılabilir mi?" sorusunda çanta yok gibi görünür. Toplam 22 ise soru şuna döner: "Bazı sayıların toplamı **tam 11** eder mi?" Her sayı bir eşya, 11 kapasitedir. Tabloda değer yerine yalnızca evet ya da hayır saklanır.

İpucu: her eleman için al / bırak kararı ve küçük bir toplam sınırı varsa knapsack'i düşün.

## Nerede kullanılır

- Sabit bütçeyle en faydalı proje ya da reklam setini seçmek.
- Kargo, konteyner ve sunucu kapasitesi doldurmak.
- Bir işi iki makineye olabildiğince eşit bölmek.

## Artıları

- Her zaman en iyi seçimi bulur.
- Aynı kalıp, kılık değiştirmiş pek çok soruyu çözer.
- Değer yeterliyse O(W) bellekle çalışır.

## Eksileri

- Süre kapasitenin **değerine** bağlıdır; kapasite milyarlarsa tablo sığmaz.
- Ağırlıklar tam sayı olmalıdır.

## Tuzaklar

- Tek satırlık çözümde kapasiteyi küçükten büyüğe gezmek. Aynı eşya birden çok kez alınır.
- Kilosu en değerli olandan başlamak. Eşyalar bölünemiyorsa bu kural yanılır.
- O(n · W)'yi "hızlı" sanmak. W bir sayıdır, eleman adedi değil: 1 GB'lık kapasiteyi byte byte gezmek 1 milyar adımdır.
- Seçilen eşyalar da isteniyorken tek satır kullanmak. Geriye yürümek için bütün satırlar gerekir.

## Kendini sına

### Baran'ın çantası 7 kg taşısaydı en yüksek değer kaç olurdu?

Çadır + tulum tam 7 kg eder: 7 + 5 = **12**. Diğer güçlü seçenek tulum + ocak + lamba: 11.

### Eşyalar bölünebilseydi (un, pirinç gibi) ne değişirdi?

O zaman [greedy](/topics/pattern-greedy/) doğru olurdu: kilosu en değerli olandan başla, sığmayanın bir kısmını al. Çanta tam dolduğu için kapasite boşa gitmez. Buna fractional knapsack denir ve sıralama yeter.

### 30 eşya var ama kapasite 1 milyar gram. Tablo kurmadan nasıl çözersin?

Eşyaları 15'erli iki gruba ayır ve her grubun 2¹⁵ = 32.768 seçimini çıkar. Sonra ilk gruptaki her seçim için ikinci gruptan kalan yere sığan en değerlisini [binary search](/topics/algo-binary-search/) ile bul. 1 milyar hücre yerine yaklaşık yarım milyon adım. Bu fikre [meet in the middle](/topics/pattern-meet-in-the-middle/) denir.
