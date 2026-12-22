# Matrix

Satır ve sütunlardan oluşan iki boyutlu array. Soruların çoğu zor bir algoritma değil, **index'leri karıştırmadan** gezmek ister.

## Senaryo

Yağız bir fotoğraf uygulamasına "90° döndür" düğmesi ekliyor. Fotoğraf, her hücresi bir piksel olan bir matrix.

İlk çözümü yeni bir matrix açıp her pikseli doğru yere kopyalamak. Çalışıyor ama 50 megapiksellik fotoğrafta bellek iki katına çıkıyor ve eski telefonlarda uygulama kapanıyor.

Döndürmeyi fotoğrafın **kendi içinde** yapması gerekiyor.

## Satır önce, sütun sonra

`m[r][c]`: r'inci satır, c'inci sütun. x ve y diye düşünmek karıştırır, çünkü x yatay olandır ve ikinci sırada gelir.

| | c = 0 | c = 1 | c = 2 |
|---|---|---|---|
| **r = 0** | 1 | 2 | 3 |
| **r = 1** | 4 | 5 | 6 |
| **r = 2** | 7 | 8 | 9 |

Her şey birkaç ilişkiye dayanır:

- **Komşular:** (r−1, c), (r+1, c), (r, c−1), (r, c+1). Dördünü de yazmak yerine bir yön listesinde tut.
- **Sınır kontrolü:** 0 ≤ r < satır ve 0 ≤ c < sütun.
- **Diagonal:** aynı çaprazdaki hücrelerde `r − c` aynıdır; diğer yöndeki çaprazda `r + c` aynıdır.
- **Tek boyuta açmak:** index = r · sütun + c. Geri dönüş: r = index / sütun, c = index % sütun.

## Yerinde 90° döndürmek

Doğrudan düşününce dört hücreyi zincirleme taşımak gerekir ve hata yapmak çok kolaydır. Daha basit bir yol var: iki kolay adım.

**1. Transpose:** satırlarla sütunları değiştir, yani `m[r][c]` ile `m[c][r]`'yi.

**2. Her satırı ters çevir.**

```
1 2 3      1 4 7      7 4 1
4 5 6  →   2 5 8  →   8 5 2
7 8 9      3 6 9      9 6 3
        transpose    ters çevir
```

O(n²) süre, O(1) ek bellek. Yağız'ın uygulaması artık kopya açmıyor. (Yerinde döndürmek yalnızca kare matrix'te mümkündür; 3 × 4'lük bir matrix döndürülünce 4 × 3 olur.)

## Spiral gezmek

Dıştan içe dolanmak için dört sınır tut: üst, alt, sol, sağ. Bir kenarı bitirince o sınırı içeri çek.

```
 1  2  3  4
 5  6  7  8
 9 10 11 12
```

Üst satır 1 2 3 4, sağ sütun 8 12, alt satır 11 10 9, sol sütun 5. Sınırlar daralır ve geriye 6 7 kalır.

Dikkat edilecek yer: üst ve sağ bittikten sonra hâlâ bir satır ve sütun **kaldığını** kontrol etmek. Yoksa tek satır kalınca aynı hücreler iki kez okunur.

## Izgara aslında bir graph'tır

Hücreler node, komşuluklar edge'dir. "Kaç ada var?", "Çıkışa en kısa yol?" gibi sorularda [BFS ya da DFS](/topics/algo-graph-traversal/) kullanılır. Yalnızca sağa ve aşağı gidiliyorsa [grid DP](/topics/algo-dp-grid/) yeter.

## Neden satır satır gezmeli?

Bellekte bir satırın elemanları yan yana durur. Satır satır gezerken işlemci sıradaki elemanları önceden getirir. Sütun sütun gezerken her adımda belleğin uzak bir yerine atlar; büyük matrix'lerde aynı iş birkaç kat yavaş sürebilir.

## Nerede kullanılır

- Görüntü işleme: döndürme, bulanıklaştırma, kenar bulma.
- Oyun tahtaları ve haritalar.
- Tablolar, makine öğrenmesindeki hesaplar.

## Artıları

- Herhangi bir hücreye O(1)'de erişilir.
- Komşuluk ilişkisi index'ten hesaplanır, ayrıca saklamak gerekmez.

## Eksileri

- Çoğu hücre boşsa bellek boşa gider.
- Satır ya da sütun eklemek pahalıdır.

## Tuzaklar

- Satır ve sütun sayısını aynı sanmak. Kare olmayan bir örnekle mutlaka dene.
- Transpose'da bütün hücreleri gezmek. Her çift iki kez değişir ve matrix eski hâline döner; yalnızca `c > r` olanları gez.
- Gezerken aynı matrix'i değiştirmek. Komşunun **eski** değeri gerekiyorsa değişiklikleri sonraya bırak ya da ayrı işaretle.
- Satırları aynı array'den çoğaltmak. Python'da `[[0] * 3] * 3` üç kez **aynı** satırı koyar; birini değiştirince hepsi değişir.

## Kendini sına

### Saat yönünün tersine 90° döndürmek için ne değişir?

Transpose aynı kalır, sonra satırlar yerine **sütunlar** ters çevrilir (yani satırların sırası). İlk satır `3 6 9` olur.

### 8 sütunlu bir matrix tek boyuta açılmış. 29'uncu index hangi hücredir?

r = 29 / 8 = 3, c = 29 % 8 = 5: **(3, 5)**.

### Her satırı sıralı ve her satırın ilk elemanı öncekinin son elemanından büyük olan bir matrix'te arama nasıl yapılır?

Tek boyuta açılmış gibi düşün: 0'dan satır · sütun − 1'e kadar sıralı tek bir array. [Binary search](/topics/algo-binary-search/) yapıp ortadaki index'i satır ve sütuna çevirirsin: O(log(satır · sütun)).
