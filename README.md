# Learning

🇬🇧 **English** | 🇹🇷 [Türkçe](README.tr.md)

Turkish guides that teach from the source. Each guide lives in its own folder as a separate site, with its own design, search and README.

**Site:** https://lxppyter.github.io/learning/

## Guides

| Guide | Topic | Site |
| ----- | ----- | ---- |
| [Muninn](muninn/) | PostgreSQL documentation, chapter by chapter | [/learning/muninn](https://lxppyter.github.io/learning/muninn/) |
| [Huginn](huginn/) | System design from scratch | [/learning/huginn](https://lxppyter.github.io/learning/huginn/) |
| [Argus Panoptes](argus-panoptes/) | Data structures and algorithms | [/learning/argus-panoptes](https://lxppyter.github.io/learning/argus-panoptes/) |
| [Docker Notes](docker-notes/) | Docker from scratch | [/learning/docker-notes](https://lxppyter.github.io/learning/docker-notes/) |

## How it is published

[`.github/workflows/pages.yml`](.github/workflows/pages.yml) builds every guide on each push to `main` and publishes them together with the list page ([`index.html`](index.html)) to GitHub Pages.

To add a guide:

1. Put it in a new folder. A Next.js guide needs `output: "export"` and `basePath: "/learning/<folder>"`.
2. Add a build step and a copy line for it in the workflow.
3. Add it to `index.html` and to the tables in both READMEs.
