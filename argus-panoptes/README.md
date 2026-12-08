# Argus Panoptes

**Veri yapılarını ve algoritmaları gör, anla, çöz.**

**Site:** https://lxppyter.github.io/argus-panoptes/ · [English](README_EN.md)

Argus Panoptes, teknik mülakatlara hazırlanan yazılımcılar için veri yapılarını, algoritmaları ve problem çözme kalıplarını anlatan, Türkçe ve İngilizce bir öğrenme platformudur. Her konu iki biçimde anlatılır: profesyonel derinlikte bir teknik açıklama ve tek tıkla açılan, gündelik benzetmelerle sade bir ELI5 anlatımı.

*Argus Panoptes, Yunan mitolojisinde yüz gözlü, hiçbir şeyi gözden kaçırmayan devdir.*

## İçerik

| Bölüm | Konular |
|---|---|
| **Veri Yapıları** (17) | Dinamik dizi, bağlı liste, çift yönlü bağlı liste, yığın (stack), kuyruk, hash map, ikili ağaç, ağaç, heap, graf, trie, union-find, AVL ağacı, segment ağacı, Fenwick ağacı, B-ağacı, skip list |
| **Algoritmalar** (14) | Bubble, selection, merge, quick ve heap sort; ikili arama; ağaç ve graf gezinme; Dijkstra, Bellman-Ford, Prim, Kruskal, A*; dinamik programlama |
| **Kalıplar** (8) | İki işaretçi, kayan pencere, prefix sum, hızlı-yavaş işaretçi, aralık birleştirme, cyclic sort, top-K eleman, iki heap |

Her konuda seviye etiketi, renklendirilmiş kod örnekleri ve konuyu pekiştiren pratik problemler bulunur.

## Özellikler

- **ELI5 modu:** Teknik anlatımı tek tıkla sade bir benzetmeye çevirir.
- **İki dil:** Bütün içerik Türkçe ve İngilizce.
- **Kod örnekleri:** Renklendirilmiş, okunaklı kod blokları.
- **Modern arayüz:** Akıcı geçişler ve mikro animasyonlar.

## Teknolojiler

Next.js (statik export), React, TypeScript, Tailwind CSS, Radix UI, Framer Motion, Shiki. Site GitHub Pages'te yayınlanır; `main` dalına her push'ta GitHub Actions derleyip yayınlar.

## Yerelde çalıştırmak

```bash
npm install
npm run dev          # http://localhost:3000/argus-panoptes/
npm run build        # statik siteyi out/ klasörüne yazar
```

## Lisans

Argus Panoptes, [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.tr) lisansıyla paylaşılır: adını vererek paylaşabilir ve uyarlayabilirsin, ama ticari amaçla kullanamazsın ve uyarladığın içeriği aynı lisansla paylaşmalısın. Ayrıntılar [LICENSE](LICENSE) dosyasında.
