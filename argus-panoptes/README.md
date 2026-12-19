# Argus Panoptes

**Veri yapılarını ve algoritmaları gör, anla, çöz.**

**Site:** https://lxppyter.github.io/argus-panoptes/ · [English](README_EN.md)

Argus Panoptes, veri yapılarını, algoritmaları ve problem çözme kalıplarını sıfırdan anlatan Türkçe bir öğrenme sitesidir. Her konu bir senaryoyla başlar, adım adım tablolarla ilerler, sık yapılan hataları gösterir ve cevaplı sorularla biter. Çözümler aynı işin dört dilde nasıl yapıldığını yan yana gösterir: TypeScript, Python, Go ve Rust.

*Argus Panoptes, Yunan mitolojisinde yüz gözlü, hiçbir şeyi gözden kaçırmayan devdir.*

## İçerik

| Bölüm | Konular |
|---|---|
| **Veri yapıları** (18) | Array, linked list, doubly linked list, stack, queue, hash table, LRU cache, binary tree, binary search tree, heap, trie, graph, union-find, AVL tree, skip list, segment tree, Fenwick tree, B-Tree |
| **Algoritmalar** (16) | Binary search; bubble, selection, merge, quick ve heap sort; tree traversal, BFS ve DFS, topological sort; dynamic programming; Dijkstra, Bellman-Ford, A*, Prim, Kruskal; KMP |
| **Kalıplar** (12) | Two pointers, sliding window, prefix sum, fast & slow pointers, binary search on answer, merge intervals, cyclic sort, top K elements, two heaps, greedy, backtracking, bit manipulation |

Her konuda seviye etiketi (Junior, Mid, Senior), karmaşıklık bilgisi, dört dilde çözüm ve konuyu pekiştiren pratik problemler bulunur.

## Çözümler nasıl doğrulanıyor?

Her çözüm kendi sonuçlarını kontrol eden, tek başına çalışan bir programdır. `npm run kod:dogrula` 184 çözümün hepsini çalıştırır: TypeScript dosyalarını Node ile, Python, Go ve Rust dosyalarını resmi Docker imajlarında. Bilgisayara bu dilleri kurmak gerekmez.

## Klasör yapısı

```
icerik/
  sira.json            konuların sırası
  <konu>/
    konu.md            anlatım
    meta.json          kategori, seviye, karmaşıklık, pratik problemler
    cozum.ts|py|go|rs  aynı çözüm, dört dilde
```

## Teknolojiler

Next.js (statik export), React, TypeScript, Tailwind CSS, Shiki. Site GitHub Pages'te yayınlanır; `main` dalına her push'ta GitHub Actions derleyip yayınlar.

## Yerelde çalıştırmak

```bash
npm install
npm run dev          # http://localhost:3000/argus-panoptes/
npm run build        # statik siteyi out/ klasörüne yazar
npm test             # arama yardımcılarının testleri
npm run kod:dogrula  # bütün çözümleri çalıştırır (Docker gerekir)
```

## Lisans

Argus Panoptes, [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.tr) lisansıyla paylaşılır: adını vererek paylaşabilir ve uyarlayabilirsin, ama ticari amaçla kullanamazsın ve uyarladığın içeriği aynı lisansla paylaşmalısın. Ayrıntılar [LICENSE](LICENSE) dosyasında.
