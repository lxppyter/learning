# Backtracking

Bir çözümü adım adım kurmak, çıkmaza girince son adımı **geri alıp** başka seçenek denemek. Bütün ihtimalleri gezer, ama işe yaramayacağı belli olan dalları erkenden keserek çoğunu hiç açmaz.

## Senaryo

Umut 4 × 4'lük bir tahtaya 4 vezir yerleştirme bulmacasıyla uğraşıyor. Vezirler aynı satır, sütun ya da çaprazda olamaz.

16 kareden 4'ünü seçmenin 1.820 yolu var; hepsini çizip tek tek kontrol etmek mümkün ama yorucu. Umut farklı bir yol deniyor: her satıra bir vezir koyarak ilerliyor. İkinci satırda koyduğu vezir birincisini tehdit ediyorsa, **üçüncü satırı hiç düşünmeden** onu kaldırıp yan kareyi deniyor.

Tek bir yanlış hamleyi erken fark etmek, onunla başlayan bütün dizilimleri bir kerede eliyor.

## İskelet: seç, ilerle, geri al

```
dene(durum):
    çözüm tamamsa: kaydet, dön
    her seçenek için:
        kurala uymuyorsa atla        ← pruning (budama)
        seçeneği uygula              ← seç
        dene(yeni durum)             ← ilerle
        seçeneği geri al             ← geri al
```

Bu bir [DFS](/topics/algo-graph-traversal/)'tir. Gezilen graph önceden hazır değildir; her seçim onu o an oluşturur.

## Subset'ler: {1, 2, 3}

Her eleman için "önce bununla devam et, sonra bunu çıkar" deriz. Yalnızca **sağdaki** elemanları ekleyerek ilerlediğimiz için {1, 2} bulunur ama {2, 1} tekrar bulunmaz.

```
[]
├─ [1]
│  ├─ [1,2]
│  │  └─ [1,2,3]
│  └─ [1,3]
├─ [2]
│  └─ [2,3]
└─ [3]
```

8 node, 8 subset: 2³. Her eleman ya var ya yok.

## Üç temel biçim

| Soru | Sonraki seçenekler | Sayı |
|---|---|---|
| Subset, combination | yalnızca sağdakiler | 2ⁿ |
| Permutation (sıra önemli) | kullanılmamış **hepsi** | n! |
| Aynı eleman tekrar kullanılabilir | kendisi ve sağdakiler | hedefe bağlı |

## Pruning neyi değiştirir?

8 vezir için:

| Yöntem | Bakılan durum |
|---|---|
| 64 kareden 8 seç | 4,4 milyar |
| Her satıra bir vezir | 8⁸ = 16,8 milyon |
| Çakışanı koyar koymaz kes | yaklaşık **2 bin** |

Sonuç aynı: 92 çözüm. Fark, yanlış dalın ne kadar **erken** kesildiğinde.

Çakışmayı hızlı görmek için üç küme tutulur: dolu sütunlar, dolu `satır − sütun` değerleri (bir yöndeki çaprazlar) ve dolu `satır + sütun` değerleri (diğer yön). Kontrol O(1)'dir.

## Backtracking mi, dynamic programming mi?

- **Çözümlerin kendisi** isteniyorsa (bütün subset'ler, bütün yollar): backtracking.
- Yalnızca **sayısı** ya da en iyi değer isteniyorsa ve aynı durumlar tekrar ediyorsa: [dynamic programming](/topics/algo-dp-climbing-stairs/).

## Nerede kullanılır

- Sudoku, satranç bulmacaları ve bulmaca üreteçleri. Karşıda bir rakip varsa aynı gezinti [minimax](/topics/algo-minimax/) olur.
- Regex motorlarının bir kısmı: eşleşmezse geri dönüp başka yol denemek.
- Paket yöneticilerinde uyumlu sürüm kombinasyonu aramak.
- Ders programı ve vardiya gibi kısıtlı planlama.

## Artıları

- Bütün çözümleri bulur, hiçbirini kaçırmaz.
- Tek bir iskelet onlarca soruda kullanılır.
- Bellek yalnızca o anki yol kadardır: O(n).

## Eksileri

- En kötü durumda üsteldir; n büyüdükçe hızla imkânsızlaşır.
- Hızı tamamen pruning'in kalitesine bağlıdır.
- Kötü yazılan regex'lerde olduğu gibi, bazı girdilerde aniden kilitlenebilir.

## Tuzaklar

- Geri almayı unutmak. Bir daldaki seçim diğer dala sızar ve sonuçlar karışır.
- Sonuca yolun **kopyası** yerine kendisini eklemek. Yol sonradan değişir; en sonda bütün sonuçlar aynı ve boş görünür.
- Aynı değerden birden çok varsa tekrarları atlamamak. Array'i sırala ve aynı seviyede öncekiyle aynı olan elemanı atla.
- Kuralı yalnızca çözüm tamamlanınca kontrol etmek. Doğru çalışır ama pruning olmadığı için brute force'tan farkı kalmaz.

## Kendini sına

### {1, 2, 2} kümesinin kaç **farklı** subset'i vardır?

{}, {1}, {2}, {1, 2}, {2, 2}, {1, 2, 2}: **6**. Tekrarlar atlanmasaydı {2} ve {1, 2} ikişer kez gelir, 8 çıkardı.

### Toplamı hedefe eşit olan combination'ları ararken elemanları önceden sıralamak neden işe yarar?

Küçükten büyüğe giderken eklenecek eleman kalan hedeften büyükse, sağındakiler de büyüktür. Tek tek atlamak yerine döngüyü **tamamen** bitirebilirsin.

### 10 elemanın bütün permutation'larını üretmek mümkün mü? 15 elemanın?

10! = 3,6 milyon: birkaç saniyede. 15! = 1,3 trilyon: saniyede 100 milyon üretsen bile 3,6 saat sürer ve saklamaya yer yetmez. Bu büyüklükte soruyu ya budamak ya da dynamic programming'e çevirmek gerekir.
