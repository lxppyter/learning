# Recursion

Bir fonksiyonun, aynı sorunun **daha küçük hâli** için kendini çağırması. Tree, graph, backtracking ve dynamic programming konularının hepsi bu fikrin üstüne kurulur.

## Senaryo

Arda bir disk temizleme programı yazıyor. "Fotoğraflar" klasörünün toplam boyutunu göstermesi gerekiyor:

```
Fotoğraflar        3 GB kendi dosyaları
├─ Tatil           5 GB kendi dosyaları
│  └─ Videolar     8 GB
└─ Aile            2 GB
```

İlk aklına gelen iç içe döngü: klasörler için bir döngü, alt klasörler için bir tane daha. Peki onun alt klasörü varsa? Onun da varsa? Kaç döngü yazacağını bilmiyor, çünkü klasörlerin kaç kat iç içe olduğunu bilmiyor.

Sonra bir şeyi fark ediyor: **bir klasörün boyutu = kendi dosyaları + alt klasörlerinin boyutu.** Alt klasör de bir klasör.

## İki parça

Her recursive fonksiyonda iki şey bulunur:

1. **Base case:** kendini çağırmadan cevap verilen en küçük durum. Burada: alt klasörü olmayan klasör.
2. **Recursive case:** sorunu küçültüp kendini çağırmak, gelen cevapları birleştirmek.

```
boyut(klasör):
    toplam = kendi dosyaları
    her alt klasör için:
        toplam += boyut(alt klasör)
    dön toplam
```

Base case burada gizlidir: alt klasör yoksa döngü hiç dönmez.

## Adım adım

```
boyut(Fotoğraflar)
├─ boyut(Tatil)
│  └─ boyut(Videolar) → 8
│  → 5 + 8 = 13
└─ boyut(Aile) → 2
→ 3 + 13 + 2 = 18
```

Her çağrı, altındakilerin cevabını bekler. Bekleyenler [stack](/topics/ds-stack/)'te durur: en son çağrılan en önce biter. Buna **call stack** denir.

## Yazarken nasıl düşünmeli?

Bütün çağrıları kafanda takip etmeye çalışma. Üç soru yeter:

1. En küçük durumda cevap ne?
2. Fonksiyonum **daha küçük** girdi için doğru çalışıyor olsaydı, cevabı nasıl kurardım?
3. Her çağrı base case'e yaklaşıyor mu?

İkinci soru işin özüdür: küçük olanın doğru çalıştığına **güven** ve yalnızca kendi adımını yaz.

## Yarıya bölmek: hızlı üs alma

2¹⁰'u 10 çarpmayla hesaplamak yerine:

- 2¹⁰ = (2⁵)²
- 2⁵ = (2²)² · 2
- 2² = (2¹)²
- 2¹ = (2⁰)² · 2

Her adımda üs yarıya iner: O(n) yerine **O(log n)**. 2 üzeri 1 milyar için 1 milyar çarpma yerine yaklaşık 30 adım.

## Maliyeti

Süre = çağrı sayısı × bir çağrının işi.

| Kod | Çağrı sayısı |
|---|---|
| Her çağrı bir kez, n − 1 ile | O(n) |
| Her çağrı bir kez, n / 2 ile | O(log n) |
| Her çağrı **iki** kez, n − 1 ile | O(2ⁿ) |
| Klasör örneği: her klasör bir kez | O(klasör sayısı) |

Bellek ise en derin noktadaki bekleyen çağrı sayısı kadardır.

Üçüncü satır tehlikelidir. Aynı alt sorular tekrar tekrar çözülüyorsa cevapları sakla: bu [dynamic programming](/topics/algo-dp-climbing-stairs/)'dir.

## Recursion olmadan

Call stack'in yaptığını kendin de yapabilirsin: bekleyenleri bir stack'e koy, boşalana kadar al. Kod biraz uzar ama derinlik sınırına takılmaz. Aşağıda iki sürüm de var.

## Nerede kullanılır

- Klasörler, menüler, yorum zincirleri, JSON: iç içe geçen her şey.
- [Tree](/topics/algo-tree-traversal/) ve [graph](/topics/algo-graph-traversal/) gezmek.
- [Merge sort](/topics/algo-merge-sort/) gibi böl ve birleştir yöntemleri.
- [Backtracking](/topics/pattern-backtracking/) ile ihtimalleri denemek.

## Artıları

- İç içe geçmiş veride en kısa ve okunaklı çözümdür.
- Kod, sorunun tanımına benzer; doğruluğunu görmek kolaydır.

## Eksileri

- Her çağrı bellekte yer tutar; çok derine inince stack overflow olur.
- Aynı alt soruyu fark etmeden defalarca çözebilir.

## Tuzaklar

- Base case'i unutmak ya da ona hiç ulaşmamak. Program stack overflow ile çöker.
- Alt çağrının sonucunu kullanmadan bırakmak. `boyut(alt)` yazıp toplama eklemezsen cevap eksik kalır.
- Bütün çağrılarda ortak bir değişkeni değiştirmek. Sonuç çağrı sırasına bağlı hâle gelir; mümkünse değeri döndür.
- Çok derin veride recursion'a güvenmek. Python varsayılan olarak yaklaşık 1.000 çağrıda durur.

## Kendini sına

### Hızlı üs almada 2¹³ için hangi üsler hesaplanır?

13 → 6 → 3 → 1 → 0. Tek üslerde (13, 3, 1) bir çarpma fazladan yapılır.

### Her çağrısı kendini iki kez, yarı büyüklükle çağıran bir fonksiyon kaç çağrı yapar?

1 + 2 + 4 + … + n ≈ 2n: **O(n)** çağrı. Her çağrı ayrıca O(n) iş yapıyorsa kat başına n, toplam O(n log n) olur. Merge sort tam olarak budur.

### Klasörler arasında kısayol olsaydı ve biri üst klasörünü gösterseydi ne olurdu?

Fonksiyon aynı klasörlere dönüp dururdu ve base case'e hiç ulaşamazdı. Gezilen klasörleri bir set'te tutmak gerekir. Bu artık bir tree değil, [cycle](/topics/ds-graph/) içeren bir graph'tır.
