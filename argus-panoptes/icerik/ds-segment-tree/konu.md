# Segment tree

Bir array üzerinde "l ile r arasındaki toplam (ya da en küçük, en büyük) kaç?" sorusunu O(log n)'de cevaplayan ve tek bir elemanı yine O(log n)'de güncelleyen tree.

## Senaryo

Tolga bir enerji şirketinde sayaç verisi işliyor. Yılın her günü için bir tüketim değeri var. Analistler sürekli "10 Mart ile 25 Haziran arası toplam?" diye soruyor. Aynı anda sayaçlardan geçmiş günlere ait düzeltmeler geliyor.

- Aralığı her seferinde toplamak: sorgu O(n), düzeltme O(1).
- [Prefix sum](/topics/pattern-prefix-sum/) tutmak: sorgu O(1), ama tek bir düzeltme ondan sonraki bütün toplamları değiştirir: O(n).

İkisi de işin bir yarısında yavaş. Tolga'ya **ikisini de** makul tutan bir orta yol lazım.

## Fikir: aralıkları önceden birleştir

Array'i ikiye böl, her yarıyı tekrar ikiye böl, tek elemana inene kadar. Her node kendi aralığının cevabını saklar.

`[2, 1, 5, 3]` için toplam tree'si:

```
            [0-3] = 11
           /          \
     [0-1] = 3      [2-3] = 8
      /    \          /    \
     2      1        5      3
```

Leaf'ler array'in kendisi. Üstteki her node iki child'ının toplamı.

## Sorgu: üç ihtimal

Bir node'un aralığı ile sorulan aralık arasında üç durum olabilir:

1. **Hiç kesişmiyor:** katkısı yok, etkisiz değeri döndür (toplam için 0).
2. **Tamamen içinde:** saklı cevabı döndür, aşağı inme.
3. **Kısmen kesişiyor:** iki child'a sor, cevapları birleştir.

1 ile 3 arasını soralım:

| Node | Durum | Sonuç |
|---|---|---|
| [0-3] | kısmen | child'lara sor |
| [0-1] | kısmen | child'lara sor |
| [0] | dışında | 0 |
| [1] | içinde | 1 |
| [2-3] | içinde | 8 |
| Toplam | | 0 + 1 + 8 = **9** |

[2-3] node'unda durduk ve 5 ile 3'e hiç bakmadık. Her seviyede en fazla iki node kısmen kesişebildiği için toplam iş **O(log n)**'dir.

## Güncelleme

Leaf'i değiştir, sonra root'a kadar olan yoldaki node'ları yeniden hesapla. Yol uzunluğu log n: **O(log n)**.

## Array'de saklamak

[Heap](/topics/ds-heap/) gibi: i'nin child'ları 2i ve 2i+1 (root 1'de). Bu derste kısa ve döngüyle yazılan **aşağıdan yukarı** sürümü kullanıyoruz: leaf'ler `n` ile `2n − 1` arasındaki yuvalarda durur, toplam 2n yuva yeter.

Sorguda iki uçtan başlanır ve yukarı çıkılır. Sol uç bir **sağ** child'sa parent'ı fazladan eleman içerir; o node tek başına alınır ve bir sağa geçilir. Sağ uç için de simetriği yapılır.

## Yalnızca toplam değil

Aynı yapı, birleştirme kuralı **birleşmeli** (associative) olan her işlemle çalışır: `(a ∘ b) ∘ c = a ∘ (b ∘ c)`.

| İşlem | Birleştirme | Etkisiz değer |
|---|---|---|
| Toplam | a + b | 0 |
| En küçük | min(a, b) | +∞ |
| En büyük | max(a, b) | −∞ |
| EBOB | ebob(a, b) | 0 |

## Nerede kullanılır

- range query ve güncellemesi bir arada olan sorular (Range Sum Query - Mutable).
- Zaman serilerinde canlı en büyük, en küçük ve toplam sorguları.
- Geometri ve takvim sorularında çakışma saymak.

## Artıları

- Sorgu ve güncelleme O(log n).
- Toplam, en küçük, en büyük gibi birçok işlemle çalışır.
- Lazy propagation eklentisiyle bütün bir aralığı da O(log n)'de günceller.

## Eksileri

- Array'in yaklaşık iki ile dört katı bellek.
- [Fenwick tree](/topics/ds-fenwick-tree/)'den daha uzun kod.
- Eleman sayısı baştan bellidir; araya ekleme desteklenmez.

## Tuzaklar

- Güncelleme yoksa segment tree kurmak. [Prefix sum](/topics/pattern-prefix-sum/) daha basittir ve sorguyu O(1) yapar.
- Etkisiz değeri yanlış seçmek. En küçük sorgusunda 0 döndürmek, pozitif sayılarda her cevabı 0 yapar; doğrusu +∞'dur.
- Aralığın sonunun dahil olup olmadığını karıştırmak. Bu dersteki `query(l, r)` r'yi **içermez**.
- Recursive sürümde 2n yuva ayırmak. Recursive yazımda 4n yuva gerekir; 2n yalnızca aşağıdan yukarı sürüm için yeterlidir.

## Kendini sına

### 1.000.000 elemanda 100.000 sorgu ve 100.000 güncelleme var. Düz tarama ile segment tree'yi kabaca karşılaştır.

Düz tarama: sorgular en kötü 10⁵ × 10⁶ = **10¹¹** işlem. Segment tree: 2 × 10⁵ işlem × yaklaşık 20 adım = **4 × 10⁶** artı kurulum için 2 × 10⁶. Aradaki fark on binlerce kat.

### Neden çıkarma işlemiyle segment tree kurulamaz?

Çıkarma birleşmeli değildir: (5 − 3) − 1 = 1, ama 5 − (3 − 1) = 3. Tree, aralığı farklı yerlerden bölerek birleştirir; sonucun bölme yerine bağlı olmaması gerekir.

### En küçük değer sorgusunda prefix array'i neden işe yaramaz?

Toplamda `prefix[r] − prefix[l]` ile baştaki kısmı geri çıkarabiliriz. En küçük değerin tersi yoktur: baştan r'ye kadarki en küçük 2 ise, bu 2'nin l'den önce mi sonra mı olduğu bilinemez. Aralıkları gerçekten saklayan bir yapı gerekir.
