# Bridges & articulation points

Yönsüz bir [graph](/topics/ds-graph/)'ta kopunca **ağı ikiye ayıran** edge'leri (bridge) ve node'ları (articulation point) bulmak. Tek bir DFS yeter: O(V + E).

## Senaryo

Onur bir şirketin ağından sorumlu. 6 switch ve 7 kablo var:

```
0 ─── 1 ─── 3 ─── 4
 \   /       \   /
   2           5
```

Geçen hafta tek bir kablo koptu ve şirketin yarısı çevrimdışı kaldı. Onur şunu istiyor: "Koparsa ağı bölecek **bütün** kabloları listele, yanlarına yedek çekelim."

Her kabloyu tek tek çıkarıp ağı yeniden gezmek işe yarar: O(E · (V + E)). 100.000 kabloluk bir ağda 10 milyardan fazla adım.

## Fikir: yedek yolu olan kablo köprü değildir

Bir kablo bir cycle'ın parçasıysa koptuğunda öbür taraftan dolaşılır. Köprü, **hiçbir cycle'da olmayan** edge'dir.

Cycle'ı DFS kendiliğinden gösterir: gezerken daha önce görülmüş bir node'a rastlarsan cycle buldun demektir. Her node için iki sayı tutarız:

- **seen:** node'a kaçıncı sırada varıldı?
- **low:** bu node'dan ve altındakilerden çıkıp, geldiği edge'i kullanmadan, en erken hangi sıradaki node'a ulaşılabilir?

## Örnek

0'dan başlayan gezinti 0 → 1 → 2, sonra 1 → 3 → 4 → 5 diye ilerler:

| Node | seen | low | Neden? |
|---|---|---|---|
| 0 | 0 | 0 | başlangıç |
| 1 | 1 | 0 | 2 üzerinden 0'a |
| 2 | 2 | 0 | 2–0 kablosuyla |
| 3 | 3 | 3 | geriye başka yol yok |
| 4 | 4 | 3 | 5 üzerinden 3'e |
| 5 | 5 | 3 | 5–3 kablosuyla |

1'den 3'e geçerken bak: 3'ün low'u 3, 1'in seen'i 1. 3 ve altındakiler 1'e ya da daha öncesine **başka yoldan dönemiyor**. Öyleyse 1–3 köprüdür.

Kural: `low[child] > seen[node]` ise aradaki edge bridge'dir.

## Node için kural

Bir node giderse bütün kabloları da gider. Bu yüzden eşitlik de sayılır: altındakiler en fazla **node'un kendisine** dönebiliyorsa, o node gidince kopar.

- Root dışında: `low[child] >= seen[node]` olan bir child varsa articulation point'tir.
- Root: ayrı ayrı gezilen **en az iki child**'ı varsa articulation point'tir.

Örnekte 1 ve 3 öyledir.

## Nerede kullanılır

- Ağ ve elektrik şebekelerinde tek hata noktalarını bulmak.
- Ulaşımda kapanınca bir bölgeyi ayıran yol ya da köprüyü bulmak.
- Sistem tasarımında yedeklenmesi gereken bağlantıları seçmek.

## Artıları

- Tek gezinti: O(V + E).
- Bridge'ler ve articulation point'ler aynı geçişte çıkar.
- low fikri, Tarjan'ın [strongly connected components](/topics/algo-scc/) algoritmasının da temelidir.

## Eksileri

- Küçük ayrıntılara duyarlı: `>` ile `>=` farklı sorulara cevap verir.
- Derin graph'larda recursion stack overflow verebilir.
- Ağ sürekli değişiyorsa her seferinde yeniden hesaplamak gerekir.

## Tuzaklar

- Geldiğin edge'i geri dönüş saymak. 3'ten 1'e aynı kabloyla dönmek yedek yol değildir.
- Parent'ı node numarasıyla atlamak. İki switch arasında iki kablo varsa ikincisi gerçek bir yedektir; **edge numarasıyla** atla.
- Root'u diğerleri gibi değerlendirmek. Onun için child sayısına bakılır.
- Yalnızca 0'dan başlamak. Graph parçalıysa her parçadan ayrı başlanmalı.

## Kendini sına

### Tree biçimindeki bir ağda (cycle yok) kaç bridge vardır?

Edge'lerin hepsi. n node için n − 1 bridge.

### Onur 2 ile 4 arasına bir kablo çekerse köprü kalır mı?

Hayır. 1–3 artık 1 → 3 → 4 → 2 → 1 cycle'ının parçası olur; hiçbir kablo tek başına ağı bölmez.

### 0 – 1 – 2 zincirinde 1 articulation point mi? Ya 0?

1 öyledir: gidince 0 ile 2 ayrılır. 0 gidince kalan 1 – 2 bağlı kalır; değildir.
