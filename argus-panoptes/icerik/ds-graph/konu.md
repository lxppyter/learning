# Graph

Nesneleri (vertex ya da node) ve aralarındaki bağlantıları (edge) temsil eden yapı. Şehirler ve yollar, kullanıcılar ve arkadaşlıklar, sayfalar ve linkler: hepsi graph'tır. Algoritmadan önce gelen asıl karar, graph'ı bellekte nasıl tutacağındır.

## Senaryo

Selin bir sosyal ağın "tanıyor olabileceğin kişiler" özelliği üzerinde çalışıyor. 2 milyon kullanıcı var, her kullanıcının ortalama 150 arkadaşı. Takip ilişkisi tek yönlü: Ali Ayşe'yi takip edebilir, Ayşe Ali'yi etmeyebilir.

İlk fikri 2 milyon × 2 milyonluk bir tablo tutmaktı: satır takip edeni, sütun takip edileni gösterecek, kesişimde 1 ya da 0 yazacak. Hesabı yapınca vazgeçti: 4 × 10¹² hücre, her biri bir bit olsa bile 500 GB. Üstelik hücrelerin neredeyse tamamı 0.

Selin her kullanıcının yanına yalnızca **takip ettiklerinin listesini** yazmaya karar veriyor. 2 milyon × 150 = 300 milyon kayıt. Aynı bilgi, binlerce kat daha az yer.

## Terimler

- **Vertex (düğüm)**: nesne. Kullanıcı, şehir, sayfa.
- **Edge (kenar)**: iki node arasındaki bağlantı.
- **Directed (yönlü)**: edge'in bir yönü var (takip). **Undirected (yönsüz)**: iki yönlü (arkadaşlık).
- **Weighted (ağırlıklı)**: edge'in bir değeri var (yol uzunluğu, ücret).
- **Degree (derece)**: bir node'a bağlı edge sayısı. Directed graph'ta giren (in-degree) ve çıkan (out-degree) ayrı sayılır.
- **V** node sayısı, **E** edge sayısı.

## Üç temsil

Örnek: 4 node, directed edge'ler 0→1, 0→2, 1→2, 2→3.

**Adjacency list (komşuluk listesi):** her node için neighbor'larının listesi.

```
0: [1, 2]
1: [2]
2: [3]
3: []
```

**Adjacency matrix (komşuluk matrisi):** V × V tablo; `m[u][v] = 1` ise u→v edge'i var.

```
    0 1 2 3
0 [ 0 1 1 0 ]
1 [ 0 0 1 0 ]
2 [ 0 0 0 1 ]
3 [ 0 0 0 0 ]
```

**Edge list (kenar listesi):** yalnızca edge'lerin listesi: `[(0,1), (0,2), (1,2), (2,3)]`.

## Hangisi ne zaman?

| | Adjacency list | Adjacency matrix | Edge list |
|---|---|---|---|
| Bellek | O(V + E) | O(V²) | O(E) |
| u→v edge'i var mı? | O(deg(u)) | O(1) | O(E) |
| u'nun neighbor'larını gezmek | O(deg(u)) | O(V) | O(E) |
| Edge eklemek | O(1) | O(1) | O(1) |

Gerçek dünyadaki graph'ların çoğu **seyrektir** (sparse): edge sayısı V²'den çok küçüktür. Selin'in ağında her node'un 2 milyon olası neighbor'ından yalnızca 150'si gerçek. Sparse graph'ta adjacency list neredeyse her zaman doğru seçimdir.

Matrix, graph **yoğunsa** (dense) ya da "bu iki node bağlı mı?" sorusu çok sık soruluyorsa anlamlıdır. Edge list ise edge'leri weight'e göre sıralamak gereken algoritmalarda ([Kruskal](/topics/algo-kruskal/)) ve [Bellman-Ford](/topics/algo-bellman-ford/)'da işe yarar.

## Undirected graph'ı listeye yazmak

Yönsüz bir u–v edge'i, listede **iki kez** yazılır: u'nun neighbor'larına v, v'nin neighbor'larına u. Bunu unutmak, gezinme algoritmalarının graph'ın yarısını görmemesine yol açar.

## Degree ile çözülen bir soru

"Kasabanın yargıcı" sorusu: n kişilik bir kasabada yargıç kimseye güvenmez, herkes yargıca güvenir. Güven ilişkileri directed edge'ler olarak verilmiş. Yargıcı bul.

Gezinmeye gerek yok, degree'ler yeter: yargıcın **out-degree'si 0**, **in-degree'si n − 1**'dir. Edge'leri bir kez gezip iki sayaç tutmak O(V + E)'de cevabı verir.

## Nerede kullanılır

- Haritalar ve navigasyon: [Dijkstra](/topics/algo-dijkstra/), [A*](/topics/algo-astar/).
- Sosyal ağlar: arkadaş önerisi, topluluk bulma.
- Dependency'ler: paket yöneticileri, derleme sırası ([topological sort](/topics/algo-topological-sort/)).
- Ağ altyapısı: en ucuz kablo planı ([Prim](/topics/algo-prim/), [Kruskal](/topics/algo-kruskal/)).
- Web: sayfalar ve linkler (PageRank).

## Artıları

- İlişki içeren hemen her problemi modelleyebilir.
- Adjacency list ile sparse graph'lar çok az yer kaplar.
- Gezinme, en kısa yol, bağlantılılık gibi güçlü algoritmalar hazır bekler.

## Eksileri

- Doğru temsili seçmek gerekir; yanlış seçim belleği ya da zamanı patlatır.
- Cycle'lar, kopuk parçalar, kendine dönen edge'ler gibi özel durumlar algoritmaları karmaşıklaştırır.
- Çok büyük graph'lar tek makinenin belleğine sığmayabilir.

## Tuzaklar

- Undirected edge'i listeye tek yönlü eklemek.
- Node'ların 0'dan mı 1'den mi numaralandığını kontrol etmemek. LeetCode sorularının bir kısmı 1'den başlar; boyutu n + 1 al ya da index'i kaydır.
- Sparse bir graph için V × V matris ayırmak. 100.000 node'da bu 10 milyar hücre demektir.
- Graph'ta cycle olabileceğini unutup "ziyaret edildi" kümesi tutmamak; gezinme sonsuza kadar döner.

## Kendini sına

### 10.000 node'lu, her node'un ortalama 5 edge'i olan undirected bir graph için adjacency list ve matrix ne kadar yer tutar?

Matrix: 10⁴ × 10⁴ = **10⁸ hücre**. Adjacency list: her undirected edge iki kez yazılır; 10.000 × 5 = 50.000 kayıt artı 10.000 liste başı, yani **60.000 civarı**. Fark yaklaşık 1.600 kat.

### Bir graph'taki edge sayısını adjacency list'ten nasıl bulursun?

Directed graph'ta bütün listelerin uzunluklarının toplamı E'dir. Undirected graph'ta her edge iki listede göründüğü için toplam **2E**'dir; ikiye bölmek gerekir. (Bu, "degree'lerin toplamı edge sayısının iki katıdır" kuralıdır.)

### "u ile v doğrudan bağlı mı?" sorusu saniyede milyonlarca kez soruluyorsa ne yaparsın?

Graph küçük ya da yoğunsa adjacency matrix kullanırım; cevap O(1). Sparse ve büyükse adjacency list'teki her listeyi bir hash set yaparım; cevap ortalama O(1) olur ve bellek O(V + E)'de kalır.
