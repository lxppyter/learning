# Learning

🇬🇧 [English](README.md) | 🇹🇷 **Türkçe**

Kaynağından öğreten Türkçe rehberler. Her rehber kendi klasöründe ayrı bir site olarak durur; kendi tasarımı, araması ve README'siyle.

**Site:** https://lxppyter.github.io/learning/

## Rehberler

| Rehber | Konu | Site |
| ------ | ---- | ---- |
| [Muninn](muninn/README.md) | PostgreSQL dokümanı, bölüm bölüm | [/learning/muninn](https://lxppyter.github.io/learning/muninn/) |
| [Huginn](huginn/README.md) | Sıfırdan sistem tasarımı | [/learning/huginn](https://lxppyter.github.io/learning/huginn/) |
| [Argus Panoptes](argus-panoptes/README.md) | Veri yapıları ve algoritmalar | [/learning/argus-panoptes](https://lxppyter.github.io/learning/argus-panoptes/) |
| [Docker Notları](docker-notes/README.md) | Sıfırdan Docker | [/learning/docker-notes](https://lxppyter.github.io/learning/docker-notes/) |

## Nasıl yayınlanır

[`.github/workflows/pages.yml`](.github/workflows/pages.yml), `main`'e yapılan her push'ta bütün rehberleri derler ve liste sayfasıyla ([`index.html`](index.html)) birlikte GitHub Pages'e yayınlar.

Yeni rehber eklemek için:

1. Yeni bir klasöre koy. Next.js ile yazılmış bir rehberde `output: "export"` ve `basePath: "/learning/<klasör>"` gerekir.
2. Workflow'a onun için bir derleme adımı ve bir kopyalama satırı ekle.
3. `index.html`'e ve iki README'deki tablolara ekle.
