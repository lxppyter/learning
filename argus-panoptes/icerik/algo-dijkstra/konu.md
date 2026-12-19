# Dijkstra

Kenarların maliyeti farklı olan bir graph'ta, bir noktadan diğerlerine en ucuz yolları bulmak. Her adımda **şu ana kadar en yakın** node kesinleştirilir. [Heap](/topics/ds-heap/) ile O((V + E) log V). Tek şartı: negatif maliyet olmamalı.

## Senaryo

Arda bir kurye uygulamasında rota hesaplıyor. [BFS](/topics/algo-graph-traversal/) ile başlamış: en az **kavşaktan** geçen yolu buluyor. Kuryeler şikâyetçi: önerilen yol iki kavşaktan geçiyor ama 25 dakika sürüyor; dört kavşaklı başka bir yol 12 dakika.

Sorun belli: BFS bütün yolları eşit sayıyor. Arda'nın "en az kenar"ı değil "en az **toplam süre**"yi bulması gerekiyor.

## Fikir: en yakını kesinleştir

```
      4         5
  A ────── B ────── D
  │        │        │
 1│       2│        │3
  │        │        │
  C ───────┘        │
  │        8        │
  └──────── E ──────┘
```

Kenarlar: A–B 4, A–C 1, C–B 2, B–D 5, C–E 8, D–E 3. A'dan başlayalım.

Her node için şu ana kadar bulunan en iyi uzaklığı tutarız. Başta A = 0, diğerleri sonsuz.

| Adım | Kesinleşen | Güncellemeler |
|---|---|---|
| 1 | A = 0 | B = 4, C = 1 |
| 2 | C = 1 | B = min(4, 1 + 2) = **3**, E = 9 |
| 3 | B = 3 | D = 8 |
| 4 | D = 8 | E = min(9, 8 + 3) = 9 |
| 5 | E = 9 | |

B'nin 4'ten 3'e inmesine relaxation (gevşetme) denir: daha ucuz bir yol bulunca eskisini değiştirmek.

## Neden doğru?

Bekleyenler arasında en küçüğü 3 uzaklıktaki B olsun. B'ye başka bir yoldan 3'ten ucuza gidilebilir mi? O yol, bekleyen başka bir node'dan geçmek zorunda. O node'un uzaklığı zaten 3 ya da fazla, üstüne eklenecek maliyetler de **negatif değil**. Demek ki hayır: B = 3 kesindir.

Negatif kenar bu cümleyi bozar. O durumda [Bellman-Ford](/topics/algo-bellman-ford/) gerekir.

## Heap ile hızlandırmak

"Bekleyenlerin en yakını hangisi?" sorusu her adımda sorulur. Her seferinde hepsine bakmak O(V²) eder. Min-heap bunu O(log V)'ye indirir.

Bir node'un uzaklığı iyileşince heap'teki eski kaydı bulup düzeltmek zahmetlidir. Daha basit bir yol var: **yeni kaydı ekle, eskisini orada bırak**. Heap'ten çıkan kaydın uzaklığı, bilinen en iyi uzaklıktan büyükse o kayıt bayattır; atla.

## Yolu bulmak

Uzaklığı her iyileştirdiğinde "bu node'a nereden geldim" bilgisini de güncelle. Sonunda hedeften geriye doğru yürü: B ← C ← A.

## Hangi algoritma?

| Durum | Algoritma | Süre |
|---|---|---|
| Kenarlar eşit | BFS | O(V + E) |
| Negatif olmayan ağırlıklar | Dijkstra | O((V + E) log V) |
| Negatif ağırlık olabilir | Bellman-Ford | O(V · E) |
| Tek hedef ve iyi bir tahmin var | [A*](/topics/algo-astar/) | pratikte daha az node |

## Nerede kullanılır

- Harita ve navigasyon (büyük haritalarda ön hesaplamayla birlikte).
- Ağ yönlendirme: OSPF protokolü her yönlendiricide Dijkstra çalıştırır.
- Oyunlarda farklı zeminlerin farklı hızda geçildiği yol bulma.
- En ucuz uçuş aktarması, en az gecikmeli sunucu yolu.

## Artıları

- Negatif ağırlık yokken en kısa yolu garanti eder.
- Tek çalıştırmada başlangıçtan **bütün** node'lara uzaklığı verir.
- Tek hedef aranıyorsa hedef kesinleşince durabilir.

## Eksileri

- Negatif kenarlarda yanlış sonuç verir ve bunu haber vermez.
- Hedefin yönünü bilmez; her yöne yayılır.
- Çok büyük haritalarda tek başına yavaş kalır.

## Tuzaklar

- Negatif ağırlıkla kullanmak. Hata vermez, sessizce yanlış cevap döndürür.
- Node'u heap'e **eklerken** kesinleşmiş saymak. BFS'te doğru olan bu kural burada yanlıştır; kesinleşme heap'ten **çıkarken** olur.
- Bayat kayıtları atlamamak. Sonuç doğru kalır, ama aynı node'un komşuları tekrar tekrar işlenir.
- Ulaşılamayan node'ların uzaklığını 0 bırakmak. Sonsuz olarak kalmalı ve çağırana "yol yok" denmeli.

## Kendini sına

### Yukarıdaki graph'ta B–D kenarı 5 yerine 1 olsaydı A'dan E'ye uzaklık kaç olurdu?

D = 3 + 1 = 4, E = min(9, 4 + 3) = **7**. Yol: A → C → B → D → E.

### Bütün kenarlara 10 eklersek en kısa yollar aynı kalır mı?

Kalmayabilir. Çok kenarlı yollar daha fazla artar: 3 kenarlı 6 maliyetli yol 36 olur, 1 kenarlı 7 maliyetli yol 17. Negatif kenarlardan kurtulmak için bütün kenarlara sabit eklemek bu yüzden çalışmaz.

### Heap'e aynı node birden çok kez girebiliyorsa heap ne kadar büyür?

Her kenar en fazla bir kayıt ekletir (yönsüz kenar iki yön sayılır), yani en fazla E kayıt. log E ≤ 2 log V olduğu için süre sınıfı değişmez: O((V + E) log V).
