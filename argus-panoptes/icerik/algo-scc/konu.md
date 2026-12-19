# Strongly connected components

Yönlü bir [graph](/topics/ds-graph/)'ta **birbirine karşılıklı ulaşabilen** node'ları gruplamak. Kısaca SCC. Kosaraju algoritması bunu iki DFS ile, O(V + E)'de yapar.

## Senaryo

Gizem 7 şubeli bir okulda acil durum duyurusunu hazırlıyor. Her müdür, aldığı mesajı listesindeki şubelere iletiyor. İletim **tek yönlü**: 2'nin 3'e haber vermesi, 3'ün de 2'ye haber vereceği anlamına gelmiyor.

```
0 → 1 → 2 → 0      (0, 1, 2 halka)
2 → 3
3 → 4 → 3          (3, 4 halka)
5 → 4
5 → 6 → 5          (5, 6 halka)
```

Soru: herkese ulaşmak için Gizem **en az kaç** müdürü kendisi aramalı?

## Fikir: halkaları tek nokta say

0, 1 ve 2'den birine söylemek üçüne de söylemektir. Öyleyse onları tek bir nokta gibi düşünebiliriz. Aynısı {3, 4} ve {5, 6} için de geçerli:

```
{0, 1, 2} → {3, 4} ← {5, 6}
```

Bu küçük graph'ta artık cycle yoktur; olsaydı o gruplar da birleşirdi. Ona hiç ok **gelmeyen** gruplara kimse haber veremez, onları Gizem aramalı: {0, 1, 2} ve {5, 6}. Cevap 2.

## Grupları bulmak: Kosaraju

1. Graph'ı DFS ile gez. Her node'u, işi **bittiğinde** bir listeye yaz.
2. Bütün okları ters çevir.
3. Listeyi **sondan başa** oku. Grubu olmayan her node'dan ters graph'ta gez; ulaştıkların bir gruptur.

Örnekte bitiş sırası `4, 3, 2, 1, 0, 6, 5`. Sondan okuyunca:

| Başlangıç | Ters oklarla ulaşılan | Grup |
|---|---|---|
| 5 | 6 | {5, 6} |
| 0 | 2, 1 | {0, 1, 2} |
| 3 | 4 | {3, 4} |

3'ten ters yönde 2'ye ve 5'e de gidilebilir ama onların grubu zaten belli; atlanırlar.

## Neden çalışır?

Listenin sonunda, hiç ok gelmeyen bir gruptan bir node durur. Oklar ters çevrilince o gruptan **dışarı çıkış** kalmaz, gezinti grubun içinde hapsolur. O grup bitince sıradaki grup aynı duruma gelir.

Bunun hoş bir sonucu var: gruplar [topological sort](/topics/algo-topological-sort/) sırasıyla çıkar. Ayrıca sıralamak gerekmez.

## Tek geçişte: Tarjan

Tarjan algoritması aynı grupları tek DFS ile bulur. Ters graph'a gerek duymaz ama takip edilecek değer daha fazladır. Fikri [bridges](/topics/algo-bridges/) konusundakiyle aynıdır. Mülakatta Kosaraju'yu anlatmak genellikle daha kolaydır.

## Nerede kullanılır

- Paket yöneticilerinde ve derleyicilerde birbirini çağıran modülleri bulmak.
- Sosyal ağlarda karşılıklı ulaşılabilen toplulukları çıkarmak.
- Cycle'lı bir graph'ı sıraya konabilen bir graph'a indirmek.

## Artıları

- O(V + E): her node'a ve edge'e birkaç kez bakılır.
- İki sıradan DFS'ten ibaret, ezberlemesi kolay.
- Grupları topological sırada verir.

## Eksileri

- Yalnızca yönlü graph'ta anlamlı. Yönsüzde sıradan bir DFS ya da [Union-Find](/topics/ds-union-find/) yeter.
- Kosaraju ters graph için ek bellek ister.
- Derin graph'larda recursion stack overflow verebilir.

## Tuzaklar

- Node'u girerken listeye yazmak. Liste, işi **biten** sıraya göre olmalı.
- İkinci gezintide listeyi baştan okumak.
- İkinci gezintiyi ters çevrilmemiş graph'ta yapmak.
- "Ulaşılabiliyor" ile "karşılıklı ulaşılabiliyor"u karıştırmak. 2'den 3'e gidilir ama 3'ten 2'ye gidilemez; aynı grupta değiller.

## Kendini sına

### Hiç cycle'ı olmayan 10 node'lu yönlü bir graph'ta kaç grup vardır?

10. Kimse başkasıyla karşılıklı ulaşamaz, herkes tek başına bir gruptur.

### 4'ten 5'e bir ok eklenirse Gizem kaç kişiyi arar?

5 → 4 zaten vardı; şimdi {3, 4} ile {5, 6} karşılıklı ulaşır ve birleşir. Ona {0, 1, 2}'den ok gelir. Yalnızca {0, 1, 2}'den birini aramak yeter: 1 kişi.

### Grup numaraları elindeyken "a'dan b'ye gidilebilir mi?" sorusuna hemen cevap verebilir misin?

Aynı gruptalarsa evet. Farklı gruplardaysa numara tek başına yetmez: b'nin numarası a'nınkinden küçükse kesinlikle gidilemez, büyükse grup graph'ında aramak gerekir.
