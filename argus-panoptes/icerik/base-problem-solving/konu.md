# Problem solving

Daha önce görmediğin bir soruya **her seferinde aynı adımlarla** yaklaşmak. Pattern'ları bilmek işin yarısıdır; hangisinin gerektiğini sorunun kendisinden okumak diğer yarısı.

## Senaryo

Elif ilk mülakatında. Soru şu: "Bir sayı listesi ve bir hedef veriliyor. Toplamı hedefe eşit olan iki sayının **index'lerini** döndür."

Elif hemen kod yazmaya başlıyor. Beş dakika sonra listeyi sıraladığını, sıralayınca da index'lerin bozulduğunu fark ediyor. Baştan başlıyor. Süre bitiyor.

Mülakatı yapan kişi sonunda şunu söylüyor: "Çözümü biliyordun. Yalnızca soruyu okumadan başladın."

## Altı adım

1. **Kendi cümlenle anlat.** Girdi ne, çıktı ne? Değer mi isteniyor, index mi, sayısı mı?
2. **Küçük bir örneği elle çöz.** Sonra köşeleri dene: boş liste, tek eleman, tekrar eden değer, negatif sayı.
3. **Sınırları oku.** n'in en büyük değeri, hangi hızda bir çözüm gerektiğini söyler.
4. **En basit çözümü kur.** Yavaş olabilir. Doğru bir yavaş çözüm, hızlısını sınamak için de işine yarar.
5. **Boşa yapılan işi bul.** Aynı şeyi iki kez mi hesaplıyorsun? Gereksiz yere mi geri dönüyorsun? Hızlı çözüm bu sorunun cevabıdır.
6. **Yaz ve elle dene.** Kodu ikinci adımdaki örnekle satır satır yürüt.

## Sınırlar ipucudur

Bir saniyede yaklaşık 100 milyon basit işlem yapılır. Bu yüzden n'in büyüklüğü, beklenen [Big-O](/topics/base-big-o/)'yu ele verir:

| n en fazla | Yetişen hız | Akla gelenler |
|---|---|---|
| 10 | O(n!) | bütün sıralamalar |
| 20 | O(2ⁿ) | subset'ler, [backtracking](/topics/pattern-backtracking/), [bitmask DP](/topics/algo-dp-bitmask/) |
| 500 | O(n³) | üç iç içe döngü, bazı DP'ler |
| 5.000 | O(n²) | iki iç içe döngü, [iki dizili DP](/topics/algo-dp-lcs/) |
| 1.000.000 | O(n log n), O(n) | sıralama, [heap](/topics/ds-heap/), [two pointers](/topics/pattern-two-pointers/), [hash table](/topics/ds-hashmap/) |
| 1.000.000.000 | O(log n), O(√n) | [binary search](/topics/algo-binary-search/), matematik |

Bu kesin bir kural değil, bir tahmindir. Ama n ≤ 20 gördüğünde backtracking düşünmek, 100.000 gördüğünde iki iç içe döngüden vazgeçmek çoğu zaman doğru olur.

## Elif'in sorusu, adım adım

Liste `[4, 9, 7, 2]`, hedef `9`.

**Elle:** 7 + 2 = 9, cevap [2, 3]. Köşeler: hiç çift yoksa? Aynı eleman iki kez kullanılabilir mi? (Hayır.)

**Sınır:** n ≤ 100.000. İki iç içe döngü 5 milyar çift demek, yetişmez.

**Basit çözüm:** bütün çiftlere bak. O(n²), ama doğru.

**Boşa iş:** her sayı için listeyi baştan tarıyoruz. Oysa 2'ye geldiğimizde tek bir şeyi merak ediyoruz: "**7'yi daha önce gördüm mü?**"

"Gördüm mü?" sorusunu O(1)'de cevaplayan yapı hash table'dır:

| Gelen | Aranan | Daha önce görülenler | Sonuç |
|---|---|---|---|
| 4 | 5 | – | yok, 4'ü not et |
| 9 | 0 | 4 | yok, 9'u not et |
| 7 | 2 | 4, 9 | yok, 7'yi not et |
| 2 | 7 | 4, 9, 7 | **var: [2, 3]** |

O(n²)'den O(n)'e indik. Bunu sağlayan bir numara ezberlemek değil, boşa yapılan işi bulmaktı.

## Emin olmak: iki çözümü yarıştır

Yavaş çözüm çöpe gitmez. Küçük ve rastgele girdiler üretip iki çözümün sonucunu karşılaştırırsan, gözden kaçan köşeler kendiliğinden ortaya çıkar. Bu sayfadaki kod tam olarak bunu yapıyor.

## Takılınca

- Soruyu küçült: tek eleman olsaydı? Liste sıralı olsaydı?
- Elle çözerken ne yaptığını yavaşça izle. Çoğu zaman algoritma odur.
- Sondan başla: cevabı bilseydim, bir adım öncesi ne olurdu?
- Hangi pattern olduğunu çıkaramıyorsan [rehberdeki](/rehber/) soruları cevapla.

## Nerede kullanılır

- Teknik mülakatlar ve yarışmalar.
- Günlük işte belirsiz bir isteği, kod yazmadan önce netleştirmek.
- Yavaş çalışan bir ekranın hangi satır yüzünden yavaş olduğunu bulmak.

## Artıları

- Tanımadığın soruda da başlayacak bir yer verir.
- Düşünceni sesli anlatmanı kolaylaştırır; mülakatta değerlendirilen de budur.
- Yanlış soruyu çözme ihtimalini baştan azaltır.

## Eksileri

- İlk haftalarda yavaş hissettirir.
- Pattern bilgisinin yerini tutmaz, onu kullanmayı öğretir.

## Tuzaklar

- Soruyu bitirmeden kod yazmaya başlamak. İki dakikalık örnek, on dakikalık geri dönüşten ucuzdur.
- Basit çözümü söylemeden hızlısını aramak. Elinde hiçbir şey olmadan süreyi bitirebilirsin.
- Yalnızca sorudaki örneği denemek. Hatalar boş listede, tek elemanda ve tekrarlarda saklanır.
- Çözümü hemen açmak. Önce 20 – 30 dakika uğraş; açtıktan sonra kapatıp baştan kendin yaz.

## Kendini sına

### Soruda n ≤ 18 yazıyor. Bu sana ne söyler?

2¹⁸ = 262.144. Bütün subset'lere bakmak yetişir. Soru büyük ihtimalle her eleman için "al ya da alma" kararı istiyor.

### `[3, 3]` ve hedef 6 için hash table'lı çözüm doğru çalışır mı?

Evet. İlk 3 geldiğinde tablo boştur, 3 not edilir. İkinci 3 geldiğinde aranan 3 tablodadır: [0, 1]. Sayıyı **aradıktan sonra** not ettiğimiz için bir eleman kendisiyle eşleşmez.

### Liste sıralı verilseydi çözümü değiştirir miydin?

Evet. Sıralı listede [two pointers](/topics/pattern-two-pointers/) aynı işi ek bellek kullanmadan yapar: toplam küçükse soldakini, büyükse sağdakini ilerletirsin.
