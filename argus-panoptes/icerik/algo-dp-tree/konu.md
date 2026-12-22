# Tree DP

Her node'un cevabını **child'larının cevaplarından** kurmak. Alttan yukarı tek bir gezinti, bütün tree için en iyi sonucu verir: O(n).

## Senaryo

Zeynep şirket yemeğinin davet listesini hazırlıyor. Tek kural var: kimse **doğrudan yöneticisiyle** aynı listede olmayacak, herkes rahat etsin. Her çalışanın bir "eğlence puanı" var; toplam puan en yüksek olmalı.

```
        0 (4)
       /     \
    1 (4)    2 (7)
    /   \       \
 3 (2)  4 (5)   5 (1)
```

Zeynep önce katları tek tek ayırıyor. 0'ıncı ve 2'nci kat: 4 + 2 + 5 + 1 = 12. Yalnızca 1'inci kat: 4 + 7 = 11.

İkisi de en iyisi değil.

## Her node'a iki soru sor

Bir node için iki ihtimal var ve ikisi de yöneticisini ilgilendirir:

- **take:** kendisi davetli. Child'ları davetli olamaz: `değeri + child'ların skip toplamı`
- **skip:** kendisi davetli değil. Child'ları serbest: her child için `max(take, skip)` toplamı

Tek bir "en iyi" sayı döndürmek yetmez. Yönetici kendini davet etmek isterse "child davetli olmasaydı en iyi kaçtı?" bilgisine ihtiyaç duyar.

## Alttan yukarı

| Node | take | skip |
|---|---|---|
| 3 | 2 | 0 |
| 4 | 5 | 0 |
| 5 | 1 | 0 |
| 1 | 4 + 0 + 0 = 4 | 2 + 5 = **7** |
| 2 | 7 + 0 = **7** | 1 |
| 0 | 4 + 7 + 1 = 12 | 7 + 7 = **14** |

Cevap 14: 2, 3 ve 4 davetli. Farklı katlardan insanlar var; katları ayırarak bulunamazdı.

Child'lar parent'tan önce hesaplanmalı. Bu, [post-order gezinti](/topics/algo-tree-traversal/)'dir ve recursion bunu kendiliğinden yapar.

## En uzun yol: yukarı verilen ile not edilen

Tree'deki en uzak iki node arasında kaç edge var? Buna diameter denir.

En uzun yolun bir **tepe noktası** vardır; orada iki ayrı koldan gelen parçalar birleşir. Her node'da iki ayrı iş yapılır:

1. En derin iki kolu birleştir, en iyi sonuçla karşılaştırıp **not et**.
2. Yukarıya yalnızca **en derin tek kolu** ver. Yol ikiye ayrılamaz; parent en fazla birini uzatabilir.

Yukarıdaki tree'de 3 → 1 → 0 → 2 → 5 yolu 4 edge.

"Döndürdüğün" ile "not ettiğin" şeyin farklı olması bu konudaki soruların yarısının anahtarıdır.

## Kalıp

1. Bir node'un parent'ı ondan ne bilmek ister? Döndürülecek değer budur.
2. Leaf'in cevabı ne?
3. Child'ların cevapları nasıl birleşir?
4. Cevap root'ta mı, yoksa herhangi bir node'da mı?

## Nerede kullanılır

- Derleyicilerde bir ifade tree'si için en ucuz komut dizisini seçmek.
- Ağ ve yol planlamasında tree biçimli hatlarda istasyon yerleştirmek.
- Klasör boyutu: en basit hâli, yalnızca toplam alır.

## Artıları

- O(n): her node'a bir kez bakılır.
- Ayrı bir tablo gerekmez; cevap recursion'dan döner.
- Aynı dört soru çok farklı problemleri çözer.

## Eksileri

- Yalnızca cycle olmayan yapılarda çalışır.
- Çok derin tree'lerde recursion stack overflow verebilir.
- Cevap root'a değil her node'a göre isteniyorsa ikinci bir gezinti gerekir.

## Tuzaklar

- `skip` için child'ların `take`'ini almak. Child davetli olmak **zorunda** değil; ikisinin büyüğü alınır.
- Parent'a birleşik yolu döndürmek. Yol çatallanır, geçersiz olur.
- Aynı node için fonksiyonu iki kez çağırmak (biri take, biri skip için). Sonuçlar saklanmazsa süre üstel olur; ikisini birlikte döndür.
- Negatif değerlerde kolu her zaman eklemek. Toplam soruluyorsa negatif kolu 0 sayıp bırak.

## Kendini sına

### Tek bir zincir hâlindeki tree'de (her node'un tek child'ı var) bu soru hangi soruya dönüşür?

"Yan yana iki evi soyamazsın" sorusuna: yan yana iki eleman seçmeden en büyük toplam. [Tek boyutlu dynamic programming](/topics/algo-dp-climbing-stairs/) ile aynıdır.

### Diameter neden "root'un en derin iki kolu" değildir?

En uzun yol root'tan geçmeyebilir. Root'un sol kolu çok uzun ve kendi içinde iki dallıysa tepe noktası orada olur. Bu yüzden her node'da not ederiz.

### 1 milyon node'lu ve zincir biçimli bir tree'de ne sorun çıkar, ne yaparsın?

Recursion derinliği 1 milyon olur ve stack taşar. Node'ları önce BFS ile sıralayıp listeyi **tersten** gezersen child'lar yine parent'tan önce hesaplanır, recursion gerekmez.
